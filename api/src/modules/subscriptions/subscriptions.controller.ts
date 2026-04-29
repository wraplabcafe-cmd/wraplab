import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { User } from '../../common/entities/user.entity';
import { SubscriptionsService } from './subscriptions.service';
import { SubscriptionEngineService } from './subscription-engine.service';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { PauseSubscriptionDto } from './dto/pause-subscription.dto';
import { SkipDateDto } from './dto/skip-date.dto';
import { UpgradeDowngradeDto } from './dto/upgrade-downgrade.dto';

@Controller('subscriptions')
@UseGuards(JwtAuthGuard)
export class SubscriptionsController {
  constructor(
    private readonly service: SubscriptionsService,
    private readonly engine: SubscriptionEngineService,
  ) {}

  @Get('me')
  async getMySubscription(@CurrentUser() user: User) {
    return this.service.findMySubscription(user.id);
  }

  @Post()
  async create(@CurrentUser() user: User, @Body() dto: CreateSubscriptionDto) {
    return this.service.create(user, dto);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @CurrentUser() user: User,
    @Body() dto: UpdateSubscriptionDto,
  ) {
    return this.service.update(id, user.id, dto);
  }

  @Post(':id/pause')
  async pause(
    @Param('id') id: string,
    @CurrentUser() user: User,
    @Body() dto: PauseSubscriptionDto,
  ) {
    return this.service.pause(id, user.id, dto);
  }

  @Post(':id/skip')
  async skip(@Param('id') id: string, @CurrentUser() user: User, @Body() dto: SkipDateDto) {
    return this.service.skip(id, user.id, dto.date);
  }

  @Delete(':id/skip/:date')
  async removeSkip(
    @Param('id') id: string,
    @Param('date') date: string,
    @CurrentUser() user: User,
  ) {
    return this.service.removeSkip(id, user.id, date);
  }

  @Post(':id/cancel')
  async cancel(@Param('id') id: string, @CurrentUser() user: User) {
    return this.service.cancel(id, user.id);
  }

  @Get(':id/delivery-dates')
  async getDeliveryDates(
    @Param('id') id: string,
    @CurrentUser() user: User,
    @Query('from') from: string,
    @Query('to') to: string,
  ) {
    await this.service.findOne(id, user.id);
    return this.engine.getDeliveryDatesForSubscription(id, from, to);
  }

  @Post(':id/upgrade-downgrade')
  async upgradeDowngrade(
    @Param('id') id: string,
    @CurrentUser() user: User,
    @Body() dto: UpgradeDowngradeDto,
  ) {
    await this.service.findOne(id, user.id);
    return this.engine.upgradeDowngrade(id, dto.newPlanId, dto.effectiveFrom);
  }
}
