import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SubscriptionPlan } from '../../common/entities/subscription-plan.entity';

@Injectable()
export class SubscriptionPlansService {
  constructor(
    @InjectRepository(SubscriptionPlan)
    private readonly repo: Repository<SubscriptionPlan>,
  ) {}

  async findAll(activeOnly = true): Promise<SubscriptionPlan[]> {
    return this.repo.find({
      where: activeOnly ? { isActive: true } : {},
      order: { sortOrder: 'ASC', name: 'ASC' },
    });
  }

  async findByIdOrSlug(idOrSlug: string): Promise<SubscriptionPlan> {
    const isUuid = /^[0-9a-f-]{36}$/i.test(idOrSlug);
    const plan = await this.repo.findOne({
      where: isUuid ? { id: idOrSlug } : { slug: idOrSlug },
    });
    if (!plan) throw new NotFoundException('Subscription plan not found');
    return plan;
  }
}
