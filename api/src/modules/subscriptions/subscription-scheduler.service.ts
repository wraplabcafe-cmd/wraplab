import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { SubscriptionEngineService } from './subscription-engine.service';

@Injectable()
export class SubscriptionSchedulerService {
  constructor(private readonly engine: SubscriptionEngineService) {}

  /** Run daily at 00:05 UTC: mark subscriptions past endsAt as expired. */
  /** Daily at 00:05 UTC */
  @Cron('5 0 * * *')
  async handleExpireDueSubscriptions() {
    const count = await this.engine.expireDueSubscriptions();
    if (count > 0) {
      // Logger or metric
    }
  }

  /** Run daily at 06:00 UTC: process renewals for subscriptions ending in next 2 days. */
  @Cron('0 6 * * *')
  async handleRenewals() {
    const renewed = await this.engine.processRenewals(2);
    if (renewed.length > 0) {
      // Logger or metric; optionally trigger payment capture
    }
  }
}
