"use client";

import { useState } from "react";
import { useStripe, useElements, CardElement } from "@stripe/react-stripe-js";
import { PaymentMethod } from "@/app/common/types/payment-method/payment-method.type";
import { PaymentStepProps } from "@/app/common/types/checkout/payment-step.props";
import styles from "@/app/styles/checkout.module.css";
import { apiPost } from "@/app/services/api";

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: "15px",
      fontFamily: "DM Sans, sans-serif",
      color: "#f0ede8",
      letterSpacing: "0.02em",
      "::placeholder": {
        color: "#7a7570",
      },
    },
    invalid: {
      color: "#e05c5c",
      iconColor: "#e05c5c",
    },
  },
};

export function PaymentStep({
  savedCards,
  selectedCardId,
  onSelectCard,
  addingCard,
  onToggleAdding,
  onSaveCard,
  onBack,
  onNext,
}: PaymentStepProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [saving, setSaving] = useState(false);
  const [cardError, setCardError] = useState<string | null>(null);

  const handleSaveCard = async () => {
    if (!stripe || !elements) return;

    setSaving(true);
    setCardError(null);

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) return;

    const { paymentMethod, error } = await stripe.createPaymentMethod({
      type: "card",
      card: cardElement,
    });

    if (error) {
      setCardError(error.message || "Card error");
      setSaving(false);
      return;
    }

    if (paymentMethod) {
      await apiPost("/payment-methods", {
        stripePaymentMethodId: paymentMethod.id,
        isDefault: savedCards.length === 0,
      });

      onToggleAdding(false);
      onSaveCard();
    }

    setSaving(false);
  };

  return (
    <div className={styles.stepPanel}>
      <h2 className={styles.stepTitle}>Payment Method</h2>

      {/* ── Saved cards ── */}
      {savedCards.length > 0 && !addingCard && (
        <div className={styles.savedOptionsList}>
          {savedCards.map((card: PaymentMethod) => (
            <button
              key={card.id}
              className={`${styles.savedOption} ${
                selectedCardId === card.id ? styles.savedOptionSelected : ""
              }`}
              onClick={() => onSelectCard(card.id)}
              type="button"
            >
              <div className={styles.savedOptionRadio}>
                <div
                  className={`${styles.radioInner} ${
                    selectedCardId === card.id ? styles.radioInnerActive : ""
                  }`}
                />
              </div>
              <div className={styles.savedOptionBody}>
                <div className={styles.savedOptionTitle}>
                  <span className={styles.cardBrand}>{card.brand}</span>
                  <span className={styles.cardMask}>•••• {card.last4}</span>
                  {card.isDefault && (
                    <span className={styles.savedOptionBadge}>Default</span>
                  )}
                </div>
                <div className={styles.savedOptionSub}>
                  Expires {card.expiryMonth}/{card.expiryYear}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* ── Add new card ── */}
      {!addingCard ? (
        <button
          className={styles.addNewBtn}
          onClick={() => onToggleAdding(true)}
          type="button"
        >
          + Add New Card
        </button>
      ) : (
        <div className={styles.newEntryForm}>
          <h3 className={styles.newEntryTitle}>New Card</h3>

          <div className={styles.formField}>
            <label className={styles.formLabel}>Card Details</label>
            <div
              style={{
                background: "var(--bg-input)",
                border: `1px solid ${cardError ? "var(--danger)" : "var(--border)"}`,
                borderRadius: "var(--radius-sm)",
                padding: "11px 14px",
                transition: "border-color var(--transition)",
              }}
            >
              <CardElement options={CARD_ELEMENT_OPTIONS} />
            </div>
            {cardError && <span className={styles.formError}>{cardError}</span>}
          </div>

          <div className={styles.newEntryActions}>
            <button
              className={styles.btnPrimary}
              onClick={handleSaveCard}
              disabled={saving}
              type="button"
            >
              {saving ? "Saving..." : "Save Card"}
            </button>
            <button
              className={styles.btnGhost}
              onClick={() => onToggleAdding(false)}
              disabled={saving}
              type="button"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* ── Step actions ── */}
      <div className={styles.stepActions}>
        <button className={styles.btnGhost} onClick={onBack} type="button">
          ← Back
        </button>
        <button
          className={styles.btnPrimary}
          onClick={onNext}
          disabled={!selectedCardId && !addingCard}
          type="button"
        >
          Review Order →
        </button>
      </div>
    </div>
  );
}
