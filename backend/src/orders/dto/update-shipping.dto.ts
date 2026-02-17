import { PartialType } from '@nestjs/swagger';
import { CheckoutOrderDto } from './checkout-order.dto';

export class UpdateShippingDto extends PartialType(CheckoutOrderDto) {}
