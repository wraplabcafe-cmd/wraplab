import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class ValidateOfferDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  code: string;
}
