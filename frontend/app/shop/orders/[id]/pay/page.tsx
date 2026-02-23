"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { apiGet, apiPost } from "@/app/services/api";
import { PaymentMethod } from "@/app/common/types/payment-method/payment-method.type";
import styles from "./pay.module.css";

const STRIPE_KEY = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
const stripePromise = STRIPE_KEY ? loadStripe(STRIPE_KEY) : null;

function useOrderPoller(orderId: string) {
  return useCallback(
    async (onConfirmed: () => void) => {
      const MAX = 12;
      const DELAY = 1500;
      for (let i = 0; i < MAX; i++) {
        await new Promise((r) => setTimeout(r, DELAY));
        try {
          const res = await apiGet(`/orders/${orderId}`);
          if (res.success && res.data?.status !== "PENDING") {
            onConfirmed();
            return;
          }
        } catch {}
      }
      onConfirmed();
    },
    [orderId],
  );
}

function CardOption({
  card,
  selected,
  onSelect,
}: {
  card: PaymentMethod;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={`${styles.cardOption} ${selected ? styles.cardOptionSelected : ""}`}
      onClick={onSelect}
    >
      <div
        className={`${styles.cardOptionRadio} ${selected ? styles.cardOptionRadioSelected : ""}`}
      >
        <div
          className={`${styles.radioInner} ${selected ? styles.radioInnerActive : ""}`}
        />
      </div>
      <div className={styles.cardOptionBody}>
        <span className={styles.cardBrand}>{card.brand}</span>
        <span className={styles.cardMask}>•••• {card.last4}</span>
        {card.isDefault && <span className={styles.cardDefault}>Default</span>}
      </div>
      <span className={styles.cardExpiry}>
        {card.expiryMonth}/{String(card.expiryYear).slice(-2)}
      </span>
    </button>
  );
}

function NewCardForm({
  onSaved,
  onCancel,
}: {
  onSaved: (card: PaymentMethod) => void;
  onCancel: () => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!stripe || !elements) return;
    setSaving(true);
    setError(null);

    const cardEl = elements.getElement(CardElement);
    if (!cardEl) return;

    const { paymentMethod, error: stripeErr } =
      await stripe.createPaymentMethod({
        type: "card",
        card: cardEl,
      });

    if (stripeErr || !paymentMethod) {
      setError(stripeErr?.message ?? "Failed to read card");
      setSaving(false);
      return;
    }

    try {
      const res = await apiPost("/payment-methods", {
        stripePaymentMethodId: paymentMethod.id,
        isDefault: false,
      });
      if (res.success) {
        onSaved(res.data);
      } else {
        setError("Failed to save card");
      }
    } catch {
      setError("Failed to save card");
    }
    setSaving(false);
  };

  return (
    <div className={styles.newCardForm}>
      <div className={styles.stripeCardWrap}>
        <CardElement
          options={{
            style: {
              base: {
                fontSize: "15px",
                color: "#f0ede8",
                fontFamily: '"DM Sans", sans-serif',
                "::placeholder": { color: "#7a7570" },
              },
              invalid: { color: "#e05c5c" },
            },
          }}
        />
      </div>

      {error && <p className={styles.errorMsg}>{error}</p>}

      <div className={styles.newCardActions}>
        <button
          type="button"
          className={styles.saveCardBtn}
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? <span className={styles.spinnerDark} /> : "Save Card"}
        </button>
        <button
          type="button"
          className={styles.cancelNewCard}
          onClick={onCancel}
          disabled={saving}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

function PaymentForm({
  orderId,
  clientSecret,
  initialCards,
}: {
  orderId: string;
  clientSecret: string;
  initialCards: PaymentMethod[];
}) {
  const [cards, setCards] = useState<PaymentMethod[]>(initialCards);
  const defaultCard = cards.find((c) => c.isDefault) ?? cards[0];
  const [selectedCardId, setSelectedCardId] = useState<string | null>(
    defaultCard?.id ?? null,
  );
  const [addingCard, setAddingCard] = useState(cards.length === 0);
  const [status, setStatus] = useState<
    "idle" | "paying" | "polling" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const poll = useOrderPoller(orderId);

  useEffect(() => {
    if (!stripePromise) return;
    stripePromise.then((stripe) => {
      if (!stripe) return;
      stripe.retrievePaymentIntent(clientSecret).then(({ paymentIntent }) => {
        if (paymentIntent?.status === "succeeded") {
          setStatus("polling");
          poll(() => setStatus("success"));
        }
      });
    });
  }, [clientSecret, poll]);

  const handleCardSaved = (newCard: PaymentMethod) => {
    setCards((prev) => [...prev, newCard]);
    setSelectedCardId(newCard.id);
    setAddingCard(false);
  };

  const handlePay = async () => {
    const selected = cards.find((c) => c.id === selectedCardId);
    if (!selected || !stripePromise) return;

    setStatus("paying");
    setErrorMsg(null);

    const stripe = await stripePromise;
    if (!stripe) return;

    const { error, paymentIntent } = await stripe.confirmCardPayment(
      clientSecret,
      { payment_method: selected.stripePaymentMethodId },
    );

    if (error) {
      setErrorMsg(error.message ?? "Payment failed");
      setStatus("error");
      return;
    }

    if (paymentIntent?.status === "succeeded") {
      setStatus("polling");
      poll(() => setStatus("success"));
    } else if (paymentIntent?.status === "requires_action") {
      await stripe.confirmCardPayment(clientSecret, {
        payment_method: selected.stripePaymentMethodId,
        return_url: window.location.href,
      });
    }
  };

  if (status === "success") return <SuccessScreen orderId={orderId} />;

  const busy = status === "paying" || status === "polling";

  return (
    <div className={styles.form}>
      {/* ── Saved cards ── */}
      {cards.length > 0 && !addingCard && (
        <>
          <p className={styles.sectionLabel}>Saved cards</p>
          <div className={styles.cardList}>
            {cards.map((card) => (
              <CardOption
                key={card.id}
                card={card}
                selected={selectedCardId === card.id}
                onSelect={() => setSelectedCardId(card.id)}
              />
            ))}
          </div>
        </>
      )}

      {/* ── Add new card toggle / form ── */}
      {addingCard ? (
        <>
          <p className={styles.sectionLabel}>New card</p>
          {/* NewCardForm needs its own Elements wrapper for CardElement */}
          <Elements
            stripe={stripePromise}
            options={{
              appearance: {
                theme: "night",
                variables: {
                  colorPrimary: "#c8a96e",
                  colorBackground: "#1e1e1e",
                  colorText: "#f0ede8",
                  colorDanger: "#e05c5c",
                  fontFamily: '"DM Sans", sans-serif',
                  borderRadius: "8px",
                },
              },
            }}
          >
            <NewCardForm
              onSaved={handleCardSaved}
              onCancel={() => setAddingCard(false)}
            />
          </Elements>
        </>
      ) : (
        <button
          type="button"
          className={styles.addCardBtn}
          onClick={() => setAddingCard(true)}
        >
          + Add new card
        </button>
      )}

      {/* ── Errors / polling status ── */}
      {errorMsg && <p className={styles.errorMsg}>{errorMsg}</p>}
      {status === "polling" && (
        <p className={styles.pollingMsg}>Confirming your order…</p>
      )}

      {/* ── Pay button — only show when a saved card is selected ── */}
      {!addingCard && (
        <button
          type="button"
          className={styles.payBtn}
          onClick={handlePay}
          disabled={!selectedCardId || busy}
        >
          {busy ? <span className={styles.payBtnSpinner} /> : "Confirm Payment"}
        </button>
      )}

      <Link href={`/shop/orders/${orderId}`} className={styles.cancelLink}>
        ← Back to order
      </Link>
    </div>
  );
}

function SuccessScreen({ orderId }: { orderId: string }) {
  return (
    <div className={styles.successWrap}>
      <div className={styles.successRing}>
        <div className={styles.successIcon}>✦</div>
      </div>
      <h1 className={styles.successTitle}>Order Confirmed</h1>
      <p className={styles.successSub}>
        Your payment was received. We'll get things moving right away.
      </p>
      <div className={styles.successOrderId}>
        #{orderId.slice(-8).toUpperCase()}
      </div>
      <div className={styles.successActions}>
        <Link href={`/shop/orders/${orderId}`} className={styles.btnPrimary}>
          View Order
        </Link>
        <Link href="/shop" className={styles.btnGhost}>
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default function PayPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const orderId = params?.id as string;
  const clientSecret = searchParams.get("client_secret");

  const [cards, setCards] = useState<PaymentMethod[]>([]);
  const [loadingCards, setLoadingCards] = useState(true);

  useEffect(() => {
    apiGet("/payment-methods")
      .then((res) => {
        if (res.success) setCards(res.data);
      })
      .finally(() => setLoadingCards(false));
  }, []);

  if (!STRIPE_KEY || !stripePromise) {
    return (
      <div className={styles.pageWrap}>
        <div className={styles.errorState}>
          <span>⚠️</span>
          <p>
            <strong>Stripe is not configured.</strong>
            <br />
            Add <code>NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY</code> to{" "}
            <code>.env.local</code> and restart.
          </p>
          <Link href="/shop/orders" className={styles.btnGhost}>
            Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  if (!clientSecret) {
    return (
      <div className={styles.pageWrap}>
        <div className={styles.errorState}>
          <span>⚠️</span>
          <p>Invalid payment link.</p>
          <Link href="/shop/orders" className={styles.btnGhost}>
            Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.pageWrap}>
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <Link href="/shop" className={styles.logo}>
            NoNEx.
          </Link>
          <span className={styles.headerSub}>Secure Checkout</span>
        </div>

        <h2 className={styles.cardTitle}>Complete your payment</h2>
        <p className={styles.cardSub}>
          Order <strong>#{orderId.slice(-8).toUpperCase()}</strong>
        </p>

        {loadingCards ? (
          <div className={styles.loadingCards}>
            <span className={styles.payBtnSpinner} />
          </div>
        ) : (
          <PaymentForm
            orderId={orderId}
            clientSecret={clientSecret}
            initialCards={cards}
          />
        )}
      </div>
    </div>
  );
}
