import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Subscription } from '../../common/entities/subscription.entity';
import { SubscriptionPause } from '../../common/entities/subscription-pause.entity';
import { SubscriptionSkip } from '../../common/entities/subscription-skip.entity';
import { User } from '../../common/entities/user.entity';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { PauseSubscriptionDto } from './dto/pause-subscription.dto';
import { SubscriptionEngineService } from './subscription-engine.service';

@Injectable()
export class SubscriptionsService {
  constructor(
    @InjectRepository(Subscription)
    private readonly subRepo: Repository<Subscription>,
    @InjectRepository(SubscriptionPause)
    private readonly pauseRepo: Repository<SubscriptionPause>,
    @InjectRepository(SubscriptionSkip)
    private readonly skipRepo: Repository<SubscriptionSkip>,
    private readonly engine: SubscriptionEngineService,
  ) {}

  async findMySubscription(userId: string): Promise<Subscription | null> {
    return this.subRepo.findOne({
      where: { userId, status: 'active' },
      relations: ['plan', 'deliverySlot', 'pauses', 'skips'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string, userId: string): Promise<Subscription> {
    const sub = await this.subRepo.findOne({
      where: { id, userId },
      relations: ['plan', 'deliverySlot', 'pauses', 'skips'],
    });
    if (!sub) throw new NotFoundException('Subscription not found');
    return sub;
  }

  async create(user: User, dto: CreateSubscriptionDto): Promise<Subscription> {
    return this.engine.createSubscriptionWithCycle(
      user.id,
      dto.planId,
      dto.deliverySlotId,
      dto.autoRenew ?? true,
    );
  }

  async update(id: string, userId: string, dto: UpdateSubscriptionDto): Promise<Subscription> {
    const sub = await this.findOne(id, userId);
    if (sub.status !== 'active') throw new BadRequestException('Subscription is not active');
    if (dto.deliverySlotId != null) sub.deliverySlotId = dto.deliverySlotId;
    if (dto.autoRenew != null) sub.autoRenew = dto.autoRenew;
    return this.subRepo.save(sub);
  }

  async pause(id: string, userId: string, dto: PauseSubscriptionDto): Promise<SubscriptionPause> {
    await this.findOne(id, userId);
    const start = new Date(dto.startDate);
    const end = new Date(dto.endDate);
    if (end < start) throw new BadRequestException('endDate must be after startDate');
    const pause = this.pauseRepo.create({
      subscriptionId: id,
      startDate: dto.startDate,
      endDate: dto.endDate,
      reason: dto.reason,
    });
    return this.pauseRepo.save(pause);
  }

  async skip(id: string, userId: string, date: string): Promise<SubscriptionSkip> {
    await this.findOne(id, userId);
    const skip = this.skipRepo.create({ subscriptionId: id, skipDate: date });
    try {
      return await this.skipRepo.save(skip);
    } catch (e: unknown) {
      if (e && typeof e === 'object' && 'code' in e && e.code === '23505') {
        throw new BadRequestException('This date is already skipped');
      }
      throw e;
    }
  }

  async removeSkip(id: string, userId: string, date: string): Promise<{ success: boolean }> {
    await this.findOne(id, userId);
    const result = await this.skipRepo.delete({ subscriptionId: id, skipDate: date });
    return { success: (result.affected ?? 0) > 0 };
  }

  async cancel(id: string, userId: string): Promise<Subscription> {
    const sub = await this.findOne(id, userId);
    if (sub.status !== 'active') throw new BadRequestException('Subscription is not active');
    sub.status = 'cancelled';
    sub.autoRenew = false;
    return this.subRepo.save(sub);
  }
}
