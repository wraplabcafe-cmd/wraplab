import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { OffersService } from './offers.service';
import { Public } from '../../common/decorators/public.decorator';
import { ValidateOfferDto } from './dto/validate-offer.dto';

@Controller('offers')
export class OffersController {
  constructor(private readonly service: OffersService) {}

  @Get()
  @Public()
  async findAll(@Query('activeOnly') activeOnly?: string) {
    return this.service.findAll(activeOnly !== 'false');
  }

  @Post('validate')
  async validate(@Body() dto: ValidateOfferDto, @Query('subtotal') subtotal?: string) {
    const orderSubtotal = subtotal != null ? parseFloat(subtotal) : undefined;
    return this.service.validateCode(dto.code, orderSubtotal);
  }
}
