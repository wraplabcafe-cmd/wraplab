import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Subscription } from '../../common/entities/subscription.entity';
import { SubscriptionPlan } from '../../common/entities/subscription-plan.entity';
import { SubscriptionPause } from '../../common/entities/subscription-pause.entity';
import { SubscriptionSkip } from '../../common/entities/subscription-skip.entity';
import { DeliverySlot } from '../../common/entities/delivery-slot.entity';
import { Order } from '../../common/entities/order.entity';
import { OrderItem } from '../../common/entities/order-item.entity';
import { Delivery } from '../../common/entities/delivery.entity';

/** Date as YYYY-MM-DD for comparison and storage. */
function toDateString(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/** Parse YYYY-MM-DD to Date at start of day UTC. */
function parseDate(s: string): Date {
  const d = new Date(s + 'T00:00:00.000Z');
  if (isNaN(d.getTime())) throw new BadRequestException('Invalid date: ' + s);
  return d;
}

/** Get day of week 0–6 (Sunday = 0) for a date. */
function getDayOfWeek(d: Date): number {
  return d.getUTCDay();
}

@Injectable()
export class SubscriptionEngineService {
  constructor(
    @InjectRepository(Subscription)
    private readonly subRepo: Repository<Subscription>,
    @InjectRepository(SubscriptionPlan)
    private readonly planRepo: Repository<SubscriptionPlan>,
    @InjectRepository(SubscriptionPause)
    private readonly pauseRepo: Repository<SubscriptionPause>,
    @InjectRepository(SubscriptionSkip)
    private readonly skipRepo: Repository<SubscriptionSkip>,
    @InjectRepository(DeliverySlot)
    private readonly slotRepo: Repository<DeliverySlot>,
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
    @InjectRepository(OrderItem)
    private readonly orderItemRepo: Repository<OrderItem>,
    @InjectRepository(Delivery)
    private readonly deliveryRepo: Repository<Delivery>,
  ) {}

  // ─── Algorithm: Cycle end date ─────────────────────────────────────────────
  /**
   * Compute cycle end date from plan and cycle start.
   * endsAt = startDate + durationDays (exclusive: last day of cycle is startDate + durationDays - 1).
   */
  computeCycleEndDate(plan: SubscriptionPlan, startDate: Date): Date {
    const end = new Date(startDate);
    end.setUTCDate(end.getUTCDate() + plan.durationDays);
    return end;
  }

  /**
   * Compute cycle end date from plan and start date string (YYYY-MM-DD).
   */
  computeCycleEndDateFromString(plan: SubscriptionPlan, startDateStr: string): Date {
    return this.computeCycleEndDate(plan, parseDate(startDateStr));
  }

  // ─── Algorithm: Pause / Skip checks ───────────────────────────────────────
  async isDatePaused(subscriptionId: string, dateStr: string): Promise<boolean> {
    const pauses = await this.pauseRepo.find({
      where: { subscriptionId },
      select: ['startDate', 'endDate'],
    });
    const d = parseDate(dateStr);
    const t = d.getTime();
    for (const p of pauses) {
      const start = new Date(p.startDate + 'T00:00:00.000Z').getTime();
      const end = new Date(p.endDate + 'T23:59:59.999Z').getTime();
      if (t >= start && t <= end) return true;
    }
    return false;
  }

  async isDateSkipped(subscriptionId: string, dateStr: string): Promise<boolean> {
    const count = await this.skipRepo.count({
      where: { subscriptionId, skipDate: dateStr },
    });
    return count > 0;
  }

  /**
   * Returns true if the date should have a delivery (not paused, not skipped).
   */
  async shouldDeliverOn(subscriptionId: string, dateStr: string): Promise<boolean> {
    const [paused, skipped] = await Promise.all([
      this.isDatePaused(subscriptionId, dateStr),
      this.isDateSkipped(subscriptionId, dateStr),
    ]);
    return !paused && !skipped;
  }

  // ─── Algorithm: Delivery schedule generation ────────────────────────────────
  /**
   * Get all candidate delivery dates for a subscription in [fromDate, toDate]
   * that fall on the subscription's delivery slot day_of_week and are not
   * paused or skipped.
   */
  async getDeliveryDatesForSubscription(
    subscriptionId: string,
    fromDateStr: string,
    toDateStr: string,
  ): Promise<string[]> {
    const sub = await this.subRepo.findOne({
      where: { id: subscriptionId },
      relations: ['deliverySlot', 'plan'],
    });
    if (!sub) throw new NotFoundException('Subscription not found');
    if (!sub.deliverySlotId || !sub.deliverySlot)
      throw new BadRequestException('Subscription has no delivery slot');
    const slot = sub.deliverySlot;
    const fromDate = parseDate(fromDateStr);
    const toDate = parseDate(toDateStr);
    if (toDate < fromDate) return [];

    const candidates: string[] = [];
    const dayWanted = slot.dayOfWeek;
    const current = new Date(fromDate);
    while (current <= toDate) {
      if (getDayOfWeek(current) === dayWanted) {
        const dateStr = toDateString(current);
        const ok = await this.shouldDeliverOn(subscriptionId, dateStr);
        if (ok) candidates.push(dateStr);
      }
      current.setUTCDate(current.getUTCDate() + 1);
    }
    return candidates;
  }

  /**
   * Generate orders and deliveries for the given date range.
   * Creates one order per delivery date; each order has one line (subscription meal)
   * and one delivery record. Idempotent per (subscriptionId, scheduledDate).
   */
  async generateDeliverySchedule(
    subscriptionId: string,
    fromDateStr: string,
    toDateStr: string,
  ): Promise<Order[]> {
    const dates = await this.getDeliveryDatesForSubscription(
      subscriptionId,
      fromDateStr,
      toDateStr,
    );
    const sub = await this.subRepo.findOne({
      where: { id: subscriptionId },
      relations: ['plan', 'deliverySlot', 'user'],
    });
    if (!sub) throw new NotFoundException('Subscription not found');

    const plan = sub.plan;
    const price = Number(plan.price);
    const slotId = sub.deliverySlotId!;
    const userId = sub.userId;
    const orders: Order[] = [];

    for (const dateStr of dates) {
      const existing = await this.orderRepo.findOne({
        where: { subscriptionId, scheduledDate: dateStr },
      });
      if (existing) continue;

      const orderNumber = `WL-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
      const order = this.orderRepo.create({
        userId,
        subscriptionId,
        deliverySlotId: slotId,
        orderNumber,
        status: 'pending',
        subtotal: String(price),
        discountAmount: '0',
        taxAmount: '0',
        total: String(price),
        scheduledDate: dateStr,
      });
      const savedOrder = await this.orderRepo.save(order);
      const orderItem = this.orderItemRepo.create({
        orderId: savedOrder.id,
        quantity: 1,
        unitPrice: String(price),
        totalPrice: String(price),
      });
      await this.orderItemRepo.save(orderItem);
      const delivery = this.deliveryRepo.create({
        orderId: savedOrder.id,
        status: 'pending',
      });
      await this.deliveryRepo.save(delivery);
      orders.push(savedOrder);
    }
    return orders;
  }

  // ─── Subscribe (create subscription with correct endsAt) ────────────────────
  /**
   * Create a new subscription and optionally generate delivery schedule for
   * the first cycle. Caller must pass validated plan and slot.
   */
  async createSubscriptionWithCycle(
    userId: string,
    planId: string,
    deliverySlotId: string,
    autoRenew: boolean,
  ): Promise<Subscription> {
    const existing = await this.subRepo.findOne({
      where: { userId, status: 'active' },
    });
    if (existing) throw new BadRequestException('You already have an active subscription');

    const plan = await this.planRepo.findOne({ where: { id: planId } });
    if (!plan) throw new NotFoundException('Plan not found');
    const slot = await this.slotRepo.findOne({ where: { id: deliverySlotId } });
    if (!slot) throw new NotFoundException('Delivery slot not found');

    const startedAt = new Date();
    const endsAt = this.computeCycleEndDate(plan, startedAt);

    const sub = this.subRepo.create({
      userId,
      planId,
      deliverySlotId,
      startedAt,
      endsAt,
      autoRenew,
      status: 'active',
    });
    const saved = await this.subRepo.save(sub);

    const fromStr = toDateString(startedAt);
    const toStr = toDateString(new Date(endsAt.getTime() - 1));
    await this.generateDeliverySchedule(saved.id, fromStr, toStr);

    return this.subRepo.findOne({
      where: { id: saved.id },
      relations: ['plan', 'deliverySlot'],
    }) as Promise<Subscription>;
  }

  // ─── Auto renewal ──────────────────────────────────────────────────────────
  /**
   * Find subscriptions that are due for renewal (endsAt within next lookahead days,
   * autoRenew = true, status = active) and renew each: create next cycle subscription
   * and generate deliveries. Returns renewed subscription ids.
   */
  async processRenewals(lookaheadDays: number = 2): Promise<string[]> {
    const now = new Date();
    const cutoff = new Date(now);
    cutoff.setDate(cutoff.getDate() + lookaheadDays);

    const subs = await this.subRepo.find({
      where: { status: 'active', autoRenew: true },
      relations: ['plan', 'deliverySlot'],
    });

    const toRenew = subs.filter((s) => {
      const end = new Date(s.endsAt);
      return end >= now && end <= cutoff;
    });

    const renewed: string[] = [];
    for (const sub of toRenew) {
      try {
        const next = await this.renewSubscription(sub.id);
        renewed.push(next.id);
      } catch (e) {
        // Log and continue; could emit event for failed renewal
      }
    }
    return renewed;
  }

  /**
   * Renew one subscription: create a new subscription row for the next cycle,
   * set current one to 'renewed' or leave active until endsAt, and generate
   * delivery schedule for the new cycle. Optionally charge via payments service.
   */
  async renewSubscription(subscriptionId: string): Promise<Subscription> {
    const sub = await this.subRepo.findOne({
      where: { id: subscriptionId },
      relations: ['plan', 'deliverySlot', 'user'],
    });
    if (!sub) throw new NotFoundException('Subscription not found');
    if (sub.status !== 'active') throw new BadRequestException('Subscription is not active');
    if (!sub.autoRenew) throw new BadRequestException('Auto-renew is off');

    const planIdToUse = sub.pendingPlanId ?? sub.planId;
    const plan = await this.planRepo.findOne({ where: { id: planIdToUse } });
    if (!plan) throw new NotFoundException('Plan not found');

    const startedAt = new Date(sub.endsAt);
    const endsAt = this.computeCycleEndDate(plan, startedAt);

    const nextSub = this.subRepo.create({
      userId: sub.userId,
      planId: planIdToUse,
      deliverySlotId: sub.deliverySlotId,
      startedAt,
      endsAt,
      autoRenew: true,
      status: 'active',
    });
    const saved = await this.subRepo.save(nextSub);

    if (sub.pendingPlanId) {
      await this.subRepo.update(sub.id, { pendingPlanId: null });
    }

    const fromStr = toDateString(startedAt);
    const toStr = toDateString(new Date(endsAt.getTime() - 1));
    await this.generateDeliverySchedule(saved.id, fromStr, toStr);

    // TODO: Charge payment (Razorpay) for plan.price; on failure, mark subscription or retry
    return this.subRepo.findOne({
      where: { id: saved.id },
      relations: ['plan', 'deliverySlot'],
    }) as Promise<Subscription>;
  }

  // ─── Subscription expiration ───────────────────────────────────────────────
  /**
   * Mark subscriptions as expired where endsAt < now and status is still 'active'.
   */
  async expireDueSubscriptions(): Promise<number> {
    const now = new Date();
    const qb = this.subRepo
      .createQueryBuilder()
      .update(Subscription)
      .set({ status: 'expired' })
      .where('status = :status', { status: 'active' })
      .andWhere('endsAt < :now', { now });
    const r = await qb.execute();
    return r.affected ?? 0;
  }

  // ─── Upgrade / Downgrade ────────────────────────────────────────────────────
  /**
   * effectiveFrom: 'next_cycle' = change plan at renewal; 'immediate' = change now
   * and optionally prorate (simplified: we only support next_cycle for MVP).
   */
  async upgradeDowngrade(
    subscriptionId: string,
    newPlanId: string,
    effectiveFrom: 'next_cycle' | 'immediate',
  ): Promise<Subscription> {
    const sub = await this.subRepo.findOne({
      where: { id: subscriptionId },
      relations: ['plan', 'deliverySlot'],
    });
    if (!sub) throw new NotFoundException('Subscription not found');
    if (sub.status !== 'active') throw new BadRequestException('Subscription is not active');

    const newPlan = await this.planRepo.findOne({ where: { id: newPlanId } });
    if (!newPlan) throw new NotFoundException('Plan not found');

    if (effectiveFrom === 'next_cycle') {
      sub.pendingPlanId = newPlanId;
      return this.subRepo.save(sub);
    }

    const newEndsAt = this.computeCycleEndDate(newPlan, new Date(sub.startedAt));
    sub.planId = newPlanId;
    sub.endsAt = newEndsAt;
    return this.subRepo.save(sub);
  }
}
