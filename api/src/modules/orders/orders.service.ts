import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from '../../common/entities/order.entity';
import { OrderItem } from '../../common/entities/order-item.entity';
import { MenuItem } from '../../common/entities/menu-item.entity';
import { Combo } from '../../common/entities/combo.entity';
import { User } from '../../common/entities/user.entity';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
    @InjectRepository(OrderItem)
    private readonly orderItemRepo: Repository<OrderItem>,
    @InjectRepository(MenuItem)
    private readonly menuItemRepo: Repository<MenuItem>,
    @InjectRepository(Combo)
    private readonly comboRepo: Repository<Combo>,
  ) {}

  private generateOrderNumber(): string {
    return `WL-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  }

  async create(userId: string, dto: CreateOrderDto): Promise<Order> {
    let subtotal = 0;
    const items: Partial<OrderItem>[] = [];
    for (const row of dto.items) {
      if (row.menuItemId) {
        const menuItem = await this.menuItemRepo.findOne({ where: { id: row.menuItemId } });
        if (!menuItem) throw new BadRequestException(`Menu item ${row.menuItemId} not found`);
        const price = Number(menuItem.price);
        const total = price * row.quantity;
        subtotal += total;
        items.push({
          menuItemId: row.menuItemId,
          quantity: row.quantity,
          unitPrice: String(price),
          totalPrice: String(total),
        });
      } else if (row.comboId) {
        const combo = await this.comboRepo.findOne({ where: { id: row.comboId } });
        if (!combo) throw new BadRequestException(`Combo ${row.comboId} not found`);
        const price = Number(combo.price);
        const total = price * row.quantity;
        subtotal += total;
        items.push({
          comboId: row.comboId,
          quantity: row.quantity,
          unitPrice: String(price),
          totalPrice: String(total),
        });
      } else {
        throw new BadRequestException('Each item must have menuItemId or comboId');
      }
    }
    if (items.length === 0) throw new BadRequestException('At least one item required');
    const discount = 0;
    const tax = 0;
    const total = subtotal - discount + tax;
    const order = this.orderRepo.create({
      userId,
      subscriptionId: dto.subscriptionId ?? null,
      deliverySlotId: dto.deliverySlotId ?? null,
      orderNumber: this.generateOrderNumber(),
      status: 'pending',
      subtotal: String(subtotal),
      discountAmount: String(discount),
      taxAmount: String(tax),
      total: String(total),
      scheduledDate: dto.scheduledDate ?? null,
    });
    const savedOrder = await this.orderRepo.save(order);
    for (const it of items) {
      const oi = this.orderItemRepo.create({ ...it, orderId: savedOrder.id });
      await this.orderItemRepo.save(oi);
    }
    return this.orderRepo.findOne({
      where: { id: savedOrder.id },
      relations: ['orderItems', 'orderItems.menuItem', 'orderItems.combo'],
    }) as Promise<Order>;
  }

  async findAllByUser(userId: string, limit = 20, offset = 0): Promise<{ items: Order[]; total: number }> {
    const qb = this.orderRepo
      .createQueryBuilder('order')
      .where('order.userId = :userId', { userId })
      .leftJoinAndSelect('order.orderItems', 'orderItems')
      .leftJoinAndSelect('orderItems.menuItem', 'menuItem')
      .leftJoinAndSelect('orderItems.combo', 'combo')
      .orderBy('order.createdAt', 'DESC');
    const total = await qb.getCount();
    const items = await qb.take(limit).skip(offset).getMany();
    return { items, total };
  }

  async findOne(id: string, userId: string): Promise<Order> {
    const order = await this.orderRepo.findOne({
      where: { id, userId },
      relations: ['orderItems', 'orderItems.menuItem', 'orderItems.combo', 'deliverySlot'],
    });
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }
}
