import { Controller, Get, Param, Query } from '@nestjs/common';
import { SubscriptionPlansService } from './subscription-plans.service';
import { Public } from '../../common/decorators/public.decorator';

@Controller('subscription-plans')
@Public()
export class SubscriptionPlansController {
  constructor(private readonly service: SubscriptionPlansService) {}

  @Get()
  async findAll(@Query('activeOnly') activeOnly?: string) {
    return this.service.findAll(activeOnly !== 'false');
  }

  @Get(':idOrSlug')
  async findOne(@Param('idOrSlug') idOrSlug: string) {
    return this.service.findByIdOrSlug(idOrSlug);
  }
}
