"use client";

import { useMemo } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { PaymentStep } from "./Paymentstep";
import { PaymentStepProps } from "@/app/common/types/checkout/payment-step.props";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!,
);

export function StripePaymentStep(props: PaymentStepProps) {
  const options = useMemo(() => ({ locale: "auto" as const }), []);

  return (
    <Elements stripe={stripePromise} options={options}>
      <PaymentStep {...props} />
    </Elements>
  );
}
