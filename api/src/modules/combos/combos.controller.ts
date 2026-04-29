import { Controller, Get, Param, Query } from '@nestjs/common';
import { CombosService } from './combos.service';
import { Public } from '../../common/decorators/public.decorator';

@Controller('combos')
@Public()
export class CombosController {
  constructor(private readonly service: CombosService) {}

  @Get()
  async findAll(@Query('activeOnly') activeOnly?: string) {
    return this.service.findAll(activeOnly !== 'false');
  }

  @Get(':idOrSlug')
  async findOne(@Param('idOrSlug') idOrSlug: string) {
    return this.service.findByIdOrSlug(idOrSlug);
  }
}
