import { IsBoolean, IsOptional, IsUUID } from 'class-validator';

export class UpdateSubscriptionDto {
  @IsOptional()
  @IsUUID()
  deliverySlotId?: string;

  @IsOptional()
  @IsBoolean()
  autoRenew?: boolean;
}
