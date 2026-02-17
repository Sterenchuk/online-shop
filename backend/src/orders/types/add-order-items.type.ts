import { OrderItem } from './order-item.type';

export type AddOrderItemsInput = Omit<OrderItem, 'orderId'>;
