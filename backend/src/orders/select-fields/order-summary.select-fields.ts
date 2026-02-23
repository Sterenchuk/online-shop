import { Prisma } from '@prisma/client';

export const ORDER_SUMMARY_SELECT: Prisma.OrderSelect = {
  id: true,
  status: true,
  totalAmount: true,
  createdAt: true,
};
