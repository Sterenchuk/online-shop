import { OrderStatus } from "./order.type";

export interface OrderSummary {
  id: string;
  status: OrderStatus;
  totalAmount: number;
  createdAt: string;
}

export interface OrderDetailItem {
  productId: string;
  productName: string;
  unitPrice: number;
  quantity: number;
}
