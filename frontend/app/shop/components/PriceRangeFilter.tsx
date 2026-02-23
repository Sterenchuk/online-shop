"use client";

import styles from "@/app/styles/shop.module.css";

const PRICE_MIN_LIMIT = 0;
const PRICE_MAX_LIMIT = 150000;

interface PriceRangeFilterProps {
  priceMin: number;
  priceMax: number;
  onMinChange: (val: number) => void;
  onMaxChange: (val: number) => void;
}

function formatDollarDisplay(value: number) {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function parseDollarInput(raw: string) {
  const cleaned = raw.replace(/[^0-9.]/g, "");
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? 0 : parsed;
}

export function PriceRangeFilter({
  priceMin,
  priceMax,
  onMinChange,
  onMaxChange,
}: PriceRangeFilterProps) {
  const minPercent =
    ((priceMin - PRICE_MIN_LIMIT) / (PRICE_MAX_LIMIT - PRICE_MIN_LIMIT)) * 100;
  const maxPercent =
    ((priceMax - PRICE_MIN_LIMIT) / (PRICE_MAX_LIMIT - PRICE_MIN_LIMIT)) * 100;

  return (
    <section className={styles.sidebarSection}>
      <h3 className={styles.sidebarSubtitle}>Price Range</h3>

      <div className={styles.priceRangeContainer}>
        <div className={styles.priceInputsRow}>
          <div className={styles.priceInputWrapper}>
            <span className={styles.priceInputPrefix}>$</span>
            <input
              type="text"
              inputMode="numeric"
              value={formatDollarDisplay(priceMin)}
              onChange={(e) => {
                const val = parseDollarInput(e.target.value);
                onMinChange(Math.min(val, priceMax - 1));
              }}
              className={styles.priceInput}
            />
          </div>

          <span className={styles.priceDash}>—</span>

          <div className={styles.priceInputWrapper}>
            <span className={styles.priceInputPrefix}>$</span>
            <input
              type="text"
              inputMode="numeric"
              value={formatDollarDisplay(priceMax)}
              onChange={(e) => {
                const val = parseDollarInput(e.target.value);
                onMaxChange(
                  Math.min(Math.max(val, priceMin + 1), PRICE_MAX_LIMIT),
                );
              }}
              className={styles.priceInput}
            />
          </div>
        </div>

        <div className={styles.rangeWrapper}>
          <div className={styles.sliderTrack} />
          <div
            className={styles.sliderRange}
            style={{
              left: `${minPercent}%`,
              width: `${maxPercent - minPercent}%`,
            }}
          />
          <input
            type="range"
            min={PRICE_MIN_LIMIT}
            max={PRICE_MAX_LIMIT}
            value={priceMin}
            onChange={(e) =>
              onMinChange(Math.min(Number(e.target.value), priceMax - 1))
            }
            className={styles.rangeInput}
          />
          <input
            type="range"
            min={PRICE_MIN_LIMIT}
            max={PRICE_MAX_LIMIT}
            value={priceMax}
            onChange={(e) =>
              onMaxChange(Math.max(Number(e.target.value), priceMin + 1))
            }
            className={styles.rangeInput}
          />
        </div>
      </div>
    </section>
  );
}
