import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../../common/entities/user.entity';
import { Subscription } from '../../common/entities/subscription.entity';
import { Order } from '../../common/entities/order.entity';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    @InjectRepository(Subscription)
    private readonly subRepo: Repository<Subscription>,
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
  ) {}

  async getDashboard() {
    const [totalCustomers, activeSubscriptions, ordersToday] = await Promise.all([
      this.userRepo.count({ where: { role: 'customer' } }),
      this.subRepo.count({ where: { status: 'active' } }),
      this.orderRepo
        .createQueryBuilder('o')
        .where('o.createdAt >= :start', {
          start: new Date(new Date().setHours(0, 0, 0, 0)),
        })
        .getCount(),
    ]);
    return {
      totalCustomers,
      activeSubscriptions,
      ordersToday,
    };
  }

  async getCustomers(limit = 20, offset = 0) {
    const [items, total] = await this.userRepo.findAndCount({
      where: { role: 'customer' },
      order: { createdAt: 'DESC' },
      take: limit,
      skip: offset,
    });
    return { items, total };
  }

  async getSubscriptions(limit = 20, offset = 0, status?: string) {
    const qb = this.subRepo
      .createQueryBuilder('s')
      .leftJoinAndSelect('s.user', 'user')
      .leftJoinAndSelect('s.plan', 'plan')
      .orderBy('s.createdAt', 'DESC');
    if (status) qb.andWhere('s.status = :status', { status });
    const total = await qb.getCount();
    const items = await qb.take(limit).skip(offset).getMany();
    return { items, total };
  }

  async getOrders(limit = 20, offset = 0, status?: string) {
    const qb = this.orderRepo
      .createQueryBuilder('o')
      .leftJoinAndSelect('o.user', 'user')
      .leftJoinAndSelect('o.orderItems', 'items')
      .orderBy('o.createdAt', 'DESC');
    if (status) qb.andWhere('o.status = :status', { status });
    const total = await qb.getCount();
    const items = await qb.take(limit).skip(offset).getMany();
    return { items, total };
  }
}
