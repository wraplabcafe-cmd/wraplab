import { IsNotEmpty, IsString, Length, Matches, MaxLength } from 'class-validator';

export class VerifyOtpDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  @Matches(/^\+?[0-9]+$/)
  phone: string;

  @IsString()
  @IsNotEmpty()
  @Length(4, 8, { message: 'OTP must be 4-8 digits' })
  otp: string;
}
