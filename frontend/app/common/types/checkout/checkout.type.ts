export type CheckoutStep = "shipping" | "review";

export interface NewAddress {
  label: string;
  fullName: string;
  address: string;
  city: string;
  country: string;
  postalCode: string;
}

export const CHECKOUT_STEPS: {
  key: CheckoutStep;
  label: string;
  icon: string;
}[] = [
  { key: "shipping", label: "Shipping", icon: "△" },
  { key: "review", label: "Review", icon: "◈" },
];

export const EMPTY_ADDRESS: NewAddress = {
  label: "",
  fullName: "",
  address: "",
  city: "",
  country: "",
  postalCode: "",
};
