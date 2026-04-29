import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../../common/entities/user.entity';
import { Subscription } from '../../common/entities/subscription.entity';
import { Order } from '../../common/entities/order.entity';
import { Category } from '../../common/entities/category.entity';
import { MenuItem } from '../../common/entities/menu-item.entity';
import { SubscriptionPlan } from '../../common/entities/subscription-plan.entity';
import { DeliverySlot } from '../../common/entities/delivery-slot.entity';
import { Delivery } from '../../common/entities/delivery.entity';
import { Offer } from '../../common/entities/offer.entity';
import { Lead } from '../../common/entities/lead.entity';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      Subscription,
      Order,
      Category,
      MenuItem,
      SubscriptionPlan,
      DeliverySlot,
      Delivery,
      Offer,
      Lead,
    ]),
  ],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
