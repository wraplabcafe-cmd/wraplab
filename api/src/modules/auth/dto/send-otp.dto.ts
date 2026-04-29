import { IsNotEmpty, IsString, Matches, MaxLength, MinLength } from 'class-validator';

export class SendOtpDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(10, { message: 'Phone must be at least 10 digits' })
  @MaxLength(20)
  @Matches(/^\+?[0-9]+$/, { message: 'Phone must contain only digits and optional +' })
  phone: string;
}
