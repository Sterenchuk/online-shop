"use client";

import { ShippingAddress } from "@/app/common/types/shipping-address/shipping-address.type";
import styles from "@/app/styles/checkout.module.css";

interface NewAddress {
  label: string;
  fullName: string;
  address: string;
  city: string;
  country: string;
  postalCode: string;
}

interface Props {
  savedAddresses: ShippingAddress[];
  selectedAddressId: string | null;
  onSelectAddress: (id: string) => void;
  addingAddress: boolean;
  onToggleAdding: (val: boolean) => void;
  newAddress: NewAddress;
  onNewAddressChange: (field: keyof NewAddress, value: string) => void;
  addrErrors: Record<string, string>;
  onSaveAddress: () => void;
  onNext: () => void;
}

const ADDRESS_FIELDS: (keyof NewAddress)[] = [
  "label",
  "fullName",
  "address",
  "city",
  "country",
  "postalCode",
];

function fieldLabel(field: keyof NewAddress): string {
  if (field === "fullName") return "Full Name";
  if (field === "postalCode") return "Postal Code";
  return field.charAt(0).toUpperCase() + field.slice(1);
}

export function ShippingStep({
  savedAddresses,
  selectedAddressId,
  onSelectAddress,
  addingAddress,
  onToggleAdding,
  newAddress,
  onNewAddressChange,
  addrErrors,
  onSaveAddress,
  onNext,
}: Props) {
  return (
    <div className={styles.stepPanel}>
      <h2 className={styles.stepTitle}>Shipping Address</h2>

      {savedAddresses.length > 0 && !addingAddress && (
        <div className={styles.savedOptionsList}>
          {savedAddresses.map((addr) => (
            <button
              key={addr.id}
              className={`${styles.savedOption} ${
                selectedAddressId === addr.id ? styles.savedOptionSelected : ""
              }`}
              onClick={() => onSelectAddress(addr.id)}
            >
              <div className={styles.savedOptionRadio}>
                <div
                  className={`${styles.radioInner} ${
                    selectedAddressId === addr.id ? styles.radioInnerActive : ""
                  }`}
                />
              </div>
              <div className={styles.savedOptionBody}>
                <div className={styles.savedOptionTitle}>
                  {addr.label}
                  {addr.isDefault && (
                    <span className={styles.savedOptionBadge}>Default</span>
                  )}
                </div>
                <div className={styles.savedOptionSub}>{addr.fullName}</div>
                <div className={styles.savedOptionSub}>
                  {addr.address}, {addr.city}, {addr.country} {addr.postalCode}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {!addingAddress ? (
        <button
          className={styles.addNewBtn}
          onClick={() => onToggleAdding(true)}
        >
          + Add New Address
        </button>
      ) : (
        <div className={styles.newEntryForm}>
          <h3 className={styles.newEntryTitle}>New Address</h3>
          <div className={styles.formGrid2}>
            {ADDRESS_FIELDS.map((field) => (
              <div
                key={field}
                className={`${styles.formField} ${
                  field === "address" ? styles.formFieldFull : ""
                }`}
              >
                <label className={styles.formLabel}>{fieldLabel(field)}</label>
                <input
                  className={`${styles.formInput} ${
                    addrErrors[field] ? styles.formInputError : ""
                  }`}
                  value={newAddress[field]}
                  onChange={(e) => onNewAddressChange(field, e.target.value)}
                  placeholder={field === "label" ? "e.g. Home, Work" : ""}
                />
                {addrErrors[field] && (
                  <span className={styles.formError}>{addrErrors[field]}</span>
                )}
              </div>
            ))}
          </div>
          <div className={styles.newEntryActions}>
            <button className={styles.btnPrimary} onClick={onSaveAddress}>
              Save Address
            </button>
            <button
              className={styles.btnGhost}
              onClick={() => onToggleAdding(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className={styles.stepActions}>
        <button className={styles.btnPrimary} onClick={onNext}>
          Continue to Summary
        </button>
      </div>
    </div>
  );
}
