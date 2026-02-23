import { Prisma } from '@prisma/client';

export const ORDER_DETAILS_SELECT: Prisma.OrderSelect = {
  id: true,
  userId: true,
  status: true,
  totalAmount: true,
  createdAt: true,

  fullName: true,
  address: true,
  city: true,
  country: true,
  postalCode: true,
  phone: true,

  items: {
    select: {
      productId: true,
      productName: true,
      unitPrice: true,
      quantity: true,
    },
  },
};

export const ADMIN_ORDER_DETAILS_SELECT: Prisma.OrderSelect = {
  ...ORDER_DETAILS_SELECT,
  user: {
    select: {
      id: true,
      email: true,
      name: true,
    },
  },
};
