import { IsDateString } from 'class-validator';

export class SkipDateDto {
  @IsDateString()
  date: string;
}
