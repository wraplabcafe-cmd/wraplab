import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere } from 'typeorm';
import { Category } from '../../common/entities/category.entity';
import { MenuItem } from '../../common/entities/menu-item.entity';

@Injectable()
export class MenuService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
    @InjectRepository(MenuItem)
    private readonly menuItemRepo: Repository<MenuItem>,
  ) {}

  async findAllCategories(activeOnly = true): Promise<Category[]> {
    const where: FindOptionsWhere<Category> = {};
    if (activeOnly) where.isActive = true;
    return this.categoryRepo.find({
      where,
      order: { sortOrder: 'ASC', name: 'ASC' },
    });
  }

  async findCategoryByIdOrSlug(idOrSlug: string): Promise<Category> {
    const isUuid = /^[0-9a-f-]{36}$/i.test(idOrSlug);
    const where: FindOptionsWhere<Category> = isUuid ? { id: idOrSlug } : { slug: idOrSlug };
    const category = await this.categoryRepo.findOne({ where });
    if (!category) throw new NotFoundException('Category not found');
    return category;
  }

  async findAllMenuItems(filters: {
    categoryId?: string;
    search?: string;
    availableOnly?: boolean;
    limit?: number;
    offset?: number;
  }): Promise<{ items: MenuItem[]; total: number }> {
    const qb = this.menuItemRepo
      .createQueryBuilder('item')
      .leftJoinAndSelect('item.category', 'category');

    if (filters.categoryId) {
      qb.andWhere('item.categoryId = :categoryId', { categoryId: filters.categoryId });
    }
    if (filters.availableOnly !== false) {
      qb.andWhere('item.isAvailable = :avail', { avail: true });
    }
    if (filters.search?.trim()) {
      qb.andWhere('(item.name ILIKE :search OR item.description ILIKE :search)', {
        search: `%${filters.search.trim()}%`,
      });
    }

    const total = await qb.getCount();
    qb.orderBy('category.sortOrder', 'ASC')
      .addOrderBy('item.sortOrder', 'ASC')
      .addOrderBy('item.name', 'ASC');
    if (filters.limit != null) qb.take(filters.limit);
    if (filters.offset != null) qb.skip(filters.offset);
    const items = await qb.getMany();
    return { items, total };
  }

  async findMenuItemByIdOrSlug(idOrSlug: string, categoryId?: string): Promise<MenuItem> {
    const qb = this.menuItemRepo
      .createQueryBuilder('item')
      .leftJoinAndSelect('item.category', 'category');
    const isUuid = /^[0-9a-f-]{36}$/i.test(idOrSlug);
    if (isUuid) {
      qb.where('item.id = :id', { id: idOrSlug });
    } else {
      qb.where('item.slug = :slug', { slug: idOrSlug });
      if (categoryId) qb.andWhere('item.categoryId = :categoryId', { categoryId });
    }
    const item = await qb.getOne();
    if (!item) throw new NotFoundException('Menu item not found');
    return item;
  }
}
