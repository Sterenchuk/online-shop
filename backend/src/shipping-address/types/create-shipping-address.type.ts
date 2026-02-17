export type CreateShippingAddressType = {
  label: string;
  fullName: string;
  address: string;
  city: string;
  country: string;
  postalCode: string;
  phone?: string;
  isDefault?: boolean;
};
