import { OrderStatus } from "../types/order/order.type";

export const STATUS_STEPS = [
  "PENDING",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
] as const;

export type ActiveStatus = (typeof STATUS_STEPS)[number];

export const STATUS_LABELS: Record<OrderStatus, string> = {
  PENDING: "Pending",
  CONFIRMED: "Confirmed",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

export const STATUS_ICONS: Record<OrderStatus, string> = {
  PENDING: "⏳",
  CONFIRMED: "✅",
  SHIPPED: "📦",
  DELIVERED: "🏠",
  CANCELLED: "❌",
};
