import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Offer } from '../../common/entities/offer.entity';

@Injectable()
export class OffersService {
  constructor(
    @InjectRepository(Offer)
    private readonly repo: Repository<Offer>,
  ) {}

  async findAll(activeOnly = true): Promise<Offer[]> {
    const where: Record<string, unknown> = {};
    if (activeOnly) {
      where.isActive = true;
      where.validUntil = new Date(); // we'll use raw for "validUntil >= now"
    }
    return this.repo
      .createQueryBuilder('o')
      .where('o.isActive = :active', { active: true })
      .andWhere('o.validFrom <= :now', { now: new Date() })
      .andWhere('o.validUntil >= :now', { now: new Date() })
      .orderBy('o.validUntil', 'ASC')
      .getMany();
  }

  async validateCode(code: string, orderSubtotal?: number): Promise<{ valid: boolean; offer?: Offer; discountAmount?: number; message?: string }> {
    const offer = await this.repo.findOne({
      where: { code: code.trim().toUpperCase(), isActive: true },
    });
    if (!offer) return { valid: false, message: 'Invalid or expired offer code' };
    const now = new Date();
    if (new Date(offer.validFrom) > now) return { valid: false, message: 'Offer not yet valid' };
    if (new Date(offer.validUntil) < now) return { valid: false, message: 'Offer has expired' };
    if (offer.usageLimit != null && offer.usedCount >= offer.usageLimit) {
      return { valid: false, message: 'Offer usage limit reached' };
    }
    const minOrder = offer.minOrder != null ? Number(offer.minOrder) : 0;
    if (orderSubtotal != null && orderSubtotal < minOrder) {
      return { valid: false, message: `Minimum order amount is ${minOrder}` };
    }
    let discountAmount = 0;
    const value = Number(offer.value);
    if (offer.type === 'percentage') {
      discountAmount = orderSubtotal != null ? (orderSubtotal * value) / 100 : 0;
      if (offer.maxDiscount != null) {
        const max = Number(offer.maxDiscount);
        if (discountAmount > max) discountAmount = max;
      }
    } else {
      discountAmount = value;
    }
    return { valid: true, offer, discountAmount };
  }
}
