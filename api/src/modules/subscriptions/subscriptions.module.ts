import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Subscription } from '../../common/entities/subscription.entity';
import { SubscriptionPlan } from '../../common/entities/subscription-plan.entity';
import { SubscriptionPause } from '../../common/entities/subscription-pause.entity';
import { SubscriptionSkip } from '../../common/entities/subscription-skip.entity';
import { DeliverySlot } from '../../common/entities/delivery-slot.entity';
import { Order } from '../../common/entities/order.entity';
import { OrderItem } from '../../common/entities/order-item.entity';
import { Delivery } from '../../common/entities/delivery.entity';
import { SubscriptionsController } from './subscriptions.controller';
import { SubscriptionsService } from './subscriptions.service';
import { SubscriptionEngineService } from './subscription-engine.service';
import { SubscriptionSchedulerService } from './subscription-scheduler.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Subscription,
      SubscriptionPlan,
      SubscriptionPause,
      SubscriptionSkip,
      DeliverySlot,
      Order,
      OrderItem,
      Delivery,
    ]),
  ],
  controllers: [SubscriptionsController],
  providers: [SubscriptionsService, SubscriptionEngineService, SubscriptionSchedulerService],
  exports: [SubscriptionsService, SubscriptionEngineService],
})
export class SubscriptionsModule {}
