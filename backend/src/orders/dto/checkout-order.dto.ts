import { IsString, IsNotEmpty, IsUUID, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CheckoutOrderDto {
  @ApiProperty({ description: 'UUID of the saved shipping address' })
  @IsUUID()
  @IsNotEmpty()
  shippingAddressId: string;

  @ApiProperty({ description: 'UUID of the saved payment method' })
  @IsUUID()
  @IsNotEmpty()
  @IsOptional()
  paymentMethodId?: string;
}
