import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DietLog } from '../../common/entities/diet-log.entity';
import { CreateDietLogDto } from './dto/create-diet-log.dto';
import { UpdateDietLogDto } from './dto/update-diet-log.dto';

@Injectable()
export class DietLogsService {
  constructor(
    @InjectRepository(DietLog)
    private readonly repo: Repository<DietLog>,
  ) {}

  async findAll(
    userId: string,
    from?: string,
    to?: string,
  ): Promise<DietLog[]> {
    const qb = this.repo
      .createQueryBuilder('log')
      .where('log.userId = :userId', { userId })
      .orderBy('log.logDate', 'DESC');
    if (from) qb.andWhere('log.logDate >= :from', { from });
    if (to) qb.andWhere('log.logDate <= :to', { to });
    return qb.getMany();
  }

  async findOne(id: string, userId: string): Promise<DietLog> {
    const log = await this.repo.findOne({ where: { id, userId } });
    if (!log) throw new NotFoundException('Diet log not found');
    return log;
  }

  async create(userId: string, dto: CreateDietLogDto): Promise<DietLog> {
    const log = this.repo.create({
      userId,
      logDate: dto.logDate,
      calories: dto.calories ?? null,
      proteinG: dto.proteinG != null ? String(dto.proteinG) : null,
      weightKg: dto.weightKg != null ? String(dto.weightKg) : null,
      notes: dto.notes ?? null,
    });
    return this.repo.save(log);
  }

  async update(id: string, userId: string, dto: UpdateDietLogDto): Promise<DietLog> {
    const log = await this.findOne(id, userId);
    if (dto.logDate != null) log.logDate = dto.logDate;
    if (dto.calories != null) log.calories = dto.calories;
    if (dto.proteinG != null) log.proteinG = String(dto.proteinG);
    if (dto.weightKg != null) log.weightKg = String(dto.weightKg);
    if (dto.notes !== undefined) log.notes = dto.notes ?? null;
    return this.repo.save(log);
  }

  async remove(id: string, userId: string): Promise<{ success: boolean }> {
    const log = await this.findOne(id, userId);
    await this.repo.remove(log);
    return { success: true };
  }
}
