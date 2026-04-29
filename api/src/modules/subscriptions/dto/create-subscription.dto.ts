import { IsBoolean, IsOptional, IsUUID } from 'class-validator';

export class CreateSubscriptionDto {
  @IsUUID()
  planId: string;

  @IsUUID()
  deliverySlotId: string;

  @IsOptional()
  @IsBoolean()
  autoRenew?: boolean;
}
