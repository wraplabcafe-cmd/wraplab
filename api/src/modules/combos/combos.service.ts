import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Combo } from '../../common/entities/combo.entity';

@Injectable()
export class CombosService {
  constructor(
    @InjectRepository(Combo)
    private readonly repo: Repository<Combo>,
  ) {}

  async findAll(activeOnly = true): Promise<Combo[]> {
    return this.repo.find({
      where: activeOnly ? { isActive: true } : {},
      order: { name: 'ASC' },
    });
  }

  async findByIdOrSlug(idOrSlug: string): Promise<Combo> {
    const isUuid = /^[0-9a-f-]{36}$/i.test(idOrSlug);
    const combo = await this.repo.findOne({
      where: isUuid ? { id: idOrSlug } : { slug: idOrSlug },
    });
    if (!combo) throw new NotFoundException('Combo not found');
    return combo;
  }
}
