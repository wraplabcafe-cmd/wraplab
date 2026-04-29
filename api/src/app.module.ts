import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_GUARD } from '@nestjs/core';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';

function getTypeOrmConfig(): TypeOrmModuleOptions {
  const url = process.env.DATABASE_URL;
  if (url) {
    return {
      type: 'postgres',
      url,
      autoLoadEntities: true,
      synchronize: process.env.NODE_ENV === 'development',
      ssl: { rejectUnauthorized: false },
      extra: {
        ssl: { rejectUnauthorized: false },
      },
      keepConnectionAlive: true,
    };
  }
  return {
    type: 'postgres',
    host: process.env.DB_HOST ?? 'localhost',
    port: parseInt(process.env.DB_PORT ?? '5432', 10),
    username: process.env.DB_USER ?? 'postgres',
    password: process.env.DB_PASSWORD ?? 'postgres',
    database: process.env.DB_NAME ?? 'wraplab',
    autoLoadEntities: true,
    synchronize: process.env.NODE_ENV === 'development',
  };
}
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { MenuModule } from './modules/menu/menu.module';
import { SubscriptionPlansModule } from './modules/subscription-plans/subscription-plans.module';
import { SubscriptionsModule } from './modules/subscriptions/subscriptions.module';
import { OrdersModule } from './modules/orders/orders.module';
import { DeliverySlotsModule } from './modules/delivery-slots/delivery-slots.module';
import { DeliveriesModule } from './modules/deliveries/deliveries.module';
import { OffersModule } from './modules/offers/offers.module';
import { CombosModule } from './modules/combos/combos.module';
import { DietLogsModule } from './modules/diet-logs/diet-logs.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { AdminModule } from './modules/admin/admin.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    TypeOrmModule.forRoot(
      getTypeOrmConfig(),
    ),
    AuthModule,
    UsersModule,
    MenuModule,
    SubscriptionPlansModule,
    SubscriptionsModule,
    OrdersModule,
    DeliverySlotsModule,
    DeliveriesModule,
    OffersModule,
    CombosModule,
    DietLogsModule,
    PaymentsModule,
    NotificationsModule,
    AdminModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: JwtAuthGuard },
  ],
})
export class AppModule {}
