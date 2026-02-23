"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "@/app/styles/checkout.module.css";

import { CartItem } from "@/app/common/types/cart/cart.type";
import { ShippingAddress } from "@/app/common/types/shipping-address/shipping-address.type";
import { apiGet, apiPost } from "@/app/services/api";

import { ShippingStep } from "../components/Shippingstep";
import { ReviewStep } from "../components/Reviewstep";

type Step = "shipping" | "review";

const STEP_LABELS: Record<Step, string> = {
  shipping: "Shipping",
  review: "Review",
};
const STEP_ORDER: Step[] = ["shipping", "review"];

const EMPTY_ADDRESS = {
  label: "",
  fullName: "",
  address: "",
  city: "",
  country: "",
  postalCode: "",
};

export default function CheckoutPage() {
  const router = useRouter();

  const [step, setStep] = useState<Step>("shipping");
  const [loading, setLoading] = useState(true);

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [savedAddresses, setSavedAddresses] = useState<ShippingAddress[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null,
  );
  const [addingAddress, setAddingAddress] = useState(false);
  const [newAddress, setNewAddress] = useState(EMPTY_ADDRESS);
  const [addrErrors, setAddrErrors] = useState<Record<string, string>>({});

  const [placingOrder, setPlacingOrder] = useState(false);

  const itemCount = cartItems.reduce((s, i) => s + i.quantity, 0);
  const totalCents = cartItems.reduce(
    (s, i) => s + (i.product?.price ?? 0) * i.quantity,
    0,
  );
  const selectedAddress = savedAddresses.find(
    (a) => a.id === selectedAddressId,
  );

  useEffect(() => {
    async function load() {
      try {
        const [cartData, addrData] = await Promise.all([
          apiGet("/cart"),
          apiGet("/shipping-addresses"),
        ]);

        setCartItems(cartData?.data?.items ?? []);
        setSavedAddresses(Array.isArray(addrData?.data) ? addrData.data : []);

        const defaultAddr = addrData?.data?.find?.(
          (a: ShippingAddress) => a.isDefault,
        );
        if (defaultAddr) setSelectedAddressId(defaultAddr.id);
      } catch (e) {
        console.error("Checkout load error", e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  function handleNewAddressChange(
    field: keyof typeof EMPTY_ADDRESS,
    value: string,
  ) {
    setNewAddress((prev) => ({ ...prev, [field]: value }));
    setAddrErrors((prev) => ({ ...prev, [field]: "" }));
  }

  async function handleSaveAddress() {
    const errors: Record<string, string> = {};
    (Object.keys(EMPTY_ADDRESS) as (keyof typeof EMPTY_ADDRESS)[]).forEach(
      (f) => {
        if (!newAddress[f].trim()) errors[f] = "Required";
      },
    );
    if (Object.keys(errors).length) {
      setAddrErrors(errors);
      return;
    }
    try {
      const created: ShippingAddress = await apiPost("/shipping-addresses", {
        ...newAddress,
        isDefault: savedAddresses.length === 0,
      });
      setSavedAddresses((prev) => [...prev, created]);
      setSelectedAddressId(created.id);
      setAddingAddress(false);
      setNewAddress(EMPTY_ADDRESS);
    } catch {
      setAddrErrors({ general: "Failed to save address" });
    }
  }

  // Returns the new orderId on success, null on failure
  async function handlePlaceOrder(): Promise<string | null> {
    if (!selectedAddressId) return null;
    setPlacingOrder(true);
    try {
      const res = await apiPost("/orders", {
        shippingAddressId: selectedAddressId,
      });
      localStorage.setItem("cartCount", "0");
      const orderId = res?.data?.id ?? res?.id;
      return orderId ?? null;
    } catch (e) {
      console.error(e);
      return null;
    } finally {
      setPlacingOrder(false);
    }
  }

  function handleShippingNext() {
    if (!selectedAddressId) return;
    setStep("review");
  }

  if (loading) {
    return (
      <div className={styles.checkoutPage}>
        <div className={styles.checkoutLoading}>Loading checkout…</div>
      </div>
    );
  }

  const currentStepIndex = STEP_ORDER.indexOf(step);

  return (
    <div className={styles.checkoutPage}>
      {/* ── Header ── */}
      <header className={styles.checkoutHeader}>
        <Link href="/shop" className={styles.checkoutLogo}>
          NoNEx.
        </Link>

        <div className={styles.checkoutSteps}>
          {STEP_ORDER.map((s, idx) => (
            <div key={s} className={styles.checkoutStepItem}>
              <div
                className={`${styles.checkoutStepDot} ${
                  idx === currentStepIndex ? styles.checkoutStepDotActive : ""
                } ${idx < currentStepIndex ? styles.checkoutStepDotDone : ""}`}
              >
                {idx < currentStepIndex ? "✓" : idx + 1}
              </div>
              <span
                className={`${styles.checkoutStepLabel} ${
                  idx === currentStepIndex ? styles.checkoutStepLabelActive : ""
                }`}
              >
                {STEP_LABELS[s]}
              </span>
              {idx < STEP_ORDER.length - 1 && (
                <div
                  className={`${styles.checkoutStepLine} ${
                    idx < currentStepIndex ? styles.checkoutStepLineDone : ""
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <Link href="/shop/cart" className={styles.checkoutExit}>
          ← Back to cart
        </Link>
      </header>

      {/* ── Main grid ── */}
      {cartItems.length === 0 ? (
        <div className={styles.checkoutLoading}>
          <p>Your cart is empty.</p>
          <button
            className={styles.btnGhost}
            onClick={() => router.push("/shop")}
          >
            Back to Shop
          </button>
        </div>
      ) : (
        <div className={styles.checkoutLayout}>
          <div className={styles.checkoutMain}>
            {step === "shipping" && (
              <ShippingStep
                savedAddresses={savedAddresses}
                selectedAddressId={selectedAddressId}
                onSelectAddress={setSelectedAddressId}
                addingAddress={addingAddress}
                onToggleAdding={setAddingAddress}
                newAddress={newAddress}
                onNewAddressChange={handleNewAddressChange}
                addrErrors={addrErrors}
                onSaveAddress={handleSaveAddress}
                onNext={handleShippingNext}
              />
            )}

            {step === "review" && (
              <ReviewStep
                selectedAddress={selectedAddress}
                cartItems={cartItems}
                itemCount={itemCount}
                placingOrder={placingOrder}
                onBack={() => setStep("shipping")}
                onEditShipping={() => setStep("shipping")}
                onPlaceOrder={handlePlaceOrder}
              />
            )}
          </div>

          <aside className={styles.checkoutSummary}>
            <h3 className={styles.checkoutSummaryTitle}>Order Summary</h3>

            <div className={styles.checkoutSummaryItems}>
              {cartItems.map((item) => {
                const img =
                  item.product?.images?.find((i) => i.isPrimary) ??
                  item.product?.images?.[0];
                return (
                  <div key={item.id} className={styles.checkoutSummaryItem}>
                    <div className={styles.checkoutSummaryThumb}>
                      {img ? (
                        <img src={img.url} alt={item.product?.name} />
                      ) : (
                        <span>📦</span>
                      )}
                      <span className={styles.checkoutSummaryQtyBadge}>
                        {item.quantity}
                      </span>
                    </div>
                    <span className={styles.checkoutSummaryItemName}>
                      {item.product?.name}
                    </span>
                    <span className={styles.checkoutSummaryItemPrice}>
                      {(
                        ((item.product?.price ?? 0) * item.quantity) /
                        100
                      ).toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                      })}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className={styles.checkoutSummaryDivider} />

            <div className={styles.checkoutSummaryRow}>
              <span>Subtotal ({itemCount} items)</span>
              <span>
                {(totalCents / 100).toLocaleString("en-US", {
                  style: "currency",
                  currency: "USD",
                })}
              </span>
            </div>
            <div
              className={`${styles.checkoutSummaryRow} ${styles.checkoutSummaryShipping}`}
            >
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className={styles.checkoutSummaryTotal}>
              <span>Total</span>
              <span>
                {(totalCents / 100).toLocaleString("en-US", {
                  style: "currency",
                  currency: "USD",
                })}
              </span>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
