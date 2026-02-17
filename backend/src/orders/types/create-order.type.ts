import { OrderStatus } from '@prisma/client';
import { ShippingInfo } from './shipping-info.type';

export type CreateOrderInput = ShippingInfo & {
  status: OrderStatus;
  totalAmount: number;
};
