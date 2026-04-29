import { IsOptional, IsDateString } from 'class-validator';

export class DietLogsQueryDto {
  @IsOptional()
  @IsDateString()
  from?: string;

  @IsOptional()
  @IsDateString()
  to?: string;
}
