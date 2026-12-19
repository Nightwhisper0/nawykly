import { ApiProperty } from '@nestjs/swagger';
import { IsIn } from 'class-validator';

export class CreateCheckoutDto {
  @ApiProperty({
    enum: ['PRO_MONTHLY', 'PRO_YEARLY'],
    example: 'PRO_MONTHLY',
  })
  @IsIn(['PRO_MONTHLY', 'PRO_YEARLY'])
  plan: 'PRO_MONTHLY' | 'PRO_YEARLY';
}
