export type ShippingAddress = {
  id: string;
  userId: string;
  label: string;
  fullName: string;
  address: string;
  city: string;
  country: string;
  postalCode: string;
  phone?: string;
  isDefault: boolean;
  createdAt: string;
};
