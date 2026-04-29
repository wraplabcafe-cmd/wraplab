import { IsNumber, IsOptional, IsUUID, Min } from 'class-validator';

export class CreateOrderItemDto {
  @IsOptional()
  @IsUUID()
  menuItemId?: string;

  @IsOptional()
  @IsUUID()
  comboId?: string;

  @IsNumber()
  @Min(1)
  quantity: number;

  // Either menuItemId or comboId must be set (validated in service)
}
