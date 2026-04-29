import { Controller, Get, Param, Query } from '@nestjs/common';
import { MenuService } from './menu.service';
import { Public } from '../../common/decorators/public.decorator';
import { MenuItemsQueryDto } from './dto/menu-items-query.dto';

@Controller()
@Public()
export class MenuController {
  constructor(private readonly menuService: MenuService) {}

  @Get('categories')
  async getCategories(@Query('activeOnly') activeOnly?: string) {
    const active = activeOnly !== 'false';
    return this.menuService.findAllCategories(active);
  }

  @Get('categories/:idOrSlug')
  async getCategory(@Param('idOrSlug') idOrSlug: string) {
    return this.menuService.findCategoryByIdOrSlug(idOrSlug);
  }

  @Get('menu-items')
  async getMenuItems(@Query() query: MenuItemsQueryDto) {
    const limit = query.limit != null ? Number(query.limit) : undefined;
    const offset = query.offset != null ? Number(query.offset) : undefined;
    return this.menuService.findAllMenuItems({
      categoryId: query.categoryId,
      search: query.search,
      availableOnly: query.availableOnly !== 'false',
      limit,
      offset,
    });
  }

  @Get('menu-items/:idOrSlug')
  async getMenuItem(
    @Param('idOrSlug') idOrSlug: string,
    @Query('categoryId') categoryId?: string,
  ) {
    return this.menuService.findMenuItemByIdOrSlug(idOrSlug, categoryId);
  }
}
