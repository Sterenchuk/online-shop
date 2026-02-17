import { IsString, IsBoolean, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AddPaymentMethodDto {
  @ApiProperty({
    example: 'pm_1234567890abcdef',
    description: 'Stripe Payment Method ID obtained from Stripe.js on the frontend',
  })
  @IsString()
  stripePaymentMethodId: string;

  @ApiProperty({ example: false, required: false })
  @IsOptional()
  @IsBoolean()
  isDefault?: boolean;
}
