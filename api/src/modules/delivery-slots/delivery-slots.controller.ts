import { Controller, Get, Query } from '@nestjs/common';
import { DeliverySlotsService } from './delivery-slots.service';
import { Public } from '../../common/decorators/public.decorator';

@Controller('delivery-slots')
@Public()
export class DeliverySlotsController {
  constructor(private readonly service: DeliverySlotsService) {}

  @Get()
  async findAll(@Query('zone') zone?: string, @Query('activeOnly') activeOnly?: string) {
    return this.service.findAll(zone, activeOnly !== 'false');
  }
}
