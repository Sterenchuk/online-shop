export type PaymentMethod = {
  id: string;
  userId: string;
  last4: string;
  brand: string;
  expiryMonth: number;
  expiryYear: number;
  stripePaymentMethodId: string;
  isDefault: boolean;
  createdAt: string;
};
