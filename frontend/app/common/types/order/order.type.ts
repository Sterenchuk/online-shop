export type Order = {
  id: string;
  userId: string;
  status: OrderStatus;
  totalAmount: number; // cents

  fullName: string;
  address: string;
  city: string;
  country: string;
  postalCode: string;
  phone?: string | null;

  createdAt: Date;

  items: OrderItem[];
};

export enum OrderStatus {
  PENDING = "PENDING",
  PAID = "PAID",
  SHIPPED = "SHIPPED",
  DELIVERED = "DELIVERED",
  CANCELLED = "CANCELLED",
}

export type OrderItem = {
  id: string;
  orderId: string;
  productId: string;

  productName: string;
  unitPrice: number;
  quantity: number;
};
