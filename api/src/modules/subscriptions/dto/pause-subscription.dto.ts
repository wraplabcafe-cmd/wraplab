import { IsDateString, IsOptional, IsString, MaxLength } from 'class-validator';

export class PauseSubscriptionDto {
  @IsDateString()
  startDate: string;

  @IsDateString()
  endDate: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  reason?: string;
}
