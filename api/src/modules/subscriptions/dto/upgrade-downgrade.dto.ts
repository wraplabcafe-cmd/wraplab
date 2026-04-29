import { IsEnum, IsUUID } from 'class-validator';

export class UpgradeDowngradeDto {
  @IsUUID()
  newPlanId: string;

  @IsEnum(['next_cycle', 'immediate'])
  effectiveFrom: 'next_cycle' | 'immediate';
}
