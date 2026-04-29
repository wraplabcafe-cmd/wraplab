import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DeliverySlot } from '../../common/entities/delivery-slot.entity';

@Injectable()
export class DeliverySlotsService {
  constructor(
    @InjectRepository(DeliverySlot)
    private readonly repo: Repository<DeliverySlot>,
  ) {}

  async findAll(zone?: string, activeOnly = true): Promise<DeliverySlot[]> {
    const qb = this.repo.createQueryBuilder('s').orderBy('s.zone').addOrderBy('s.dayOfWeek');
    if (zone) qb.andWhere('s.zone = :zone', { zone });
    if (activeOnly) qb.andWhere('s.isActive = :active', { active: true });
    return qb.getMany();
  }
}
