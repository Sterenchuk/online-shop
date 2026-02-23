"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { apiGet, apiPut, apiDelete } from "@/app/services/api";
import { getCurrentUser } from "@/app/services/current-user.service";
import styles from "@/app/styles/settings.module.css";

interface Review {
  id: string;
  productId: string;
  rating: number;
  body: string;
  createdAt: string;
  product?: {
    id: string;
    name: string;
    images?: { url: string; isPrimary: boolean }[];
  };
}

export default function MyReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editRating, setEditRating] = useState(0);
  const [editHover, setEditHover] = useState(0);
  const [editBody, setEditBody] = useState("");
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await apiGet(`/reviews/user/`);
      if (data.success) {
        setReviews(data.data);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load reviews");
    } finally {
      setLoading(false);
    }
  };

  const handleStartEdit = (review: Review) => {
    setEditingId(review.id);
    setEditRating(review.rating);
    setEditBody(review.body);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditRating(0);
    setEditBody("");
  };

  const handleSaveEdit = async (reviewId: string) => {
    try {
      setSaving(true);
      const data = await apiPut(`/reviews/${reviewId}`, {
        rating: editRating,
        body: editBody,
      });
      if (data.success) {
        setReviews((prev) =>
          prev.map((r) =>
            r.id === reviewId
              ? { ...r, rating: editRating, body: editBody }
              : r,
          ),
        );
        handleCancelEdit();
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to update review");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (reviewId: string) => {
    try {
      setDeletingId(reviewId);
      const data = await apiDelete(`/reviews/${reviewId}`);
      setReviews((prev) => prev.filter((r) => r.id !== reviewId));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to delete review");
    } finally {
      setDeletingId(null);
    }
  };

  const renderStars = (rating: number, interactive = false) =>
    Array.from({ length: 5 }, (_, i) => {
      const filled = interactive
        ? i + 1 <= (editHover || editRating)
        : i + 1 <= rating;
      return (
        <button
          key={i}
          type="button"
          className={`${styles.reviewStar} ${filled ? styles.reviewStarFilled : styles.reviewStarEmpty} ${interactive ? styles.reviewStarInteractive : ""}`}
          onClick={interactive ? () => setEditRating(i + 1) : undefined}
          onMouseEnter={interactive ? () => setEditHover(i + 1) : undefined}
          onMouseLeave={interactive ? () => setEditHover(0) : undefined}
          tabIndex={interactive ? 0 : -1}
        >
          ★
        </button>
      );
    });

  if (loading) {
    return (
      <div className={styles.pageLoadingState}>
        <div className={styles.loadingDots}>
          <span />
          <span />
          <span />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.settingsPage}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>My Reviews</h1>
        <span className={styles.pageTitleCount}>{reviews.length}</span>
      </div>

      {error && <div className={styles.errorBanner}>{error}</div>}

      {reviews.length === 0 ? (
        <div className={styles.emptyReviews}>
          <div className={styles.emptyReviewsIcon}>✦</div>
          <p>You haven't written any reviews yet.</p>
          <Link href="/shop" className={styles.btnOutline}>
            Browse Products
          </Link>
        </div>
      ) : (
        <div className={styles.reviewCardList}>
          {reviews.map((review) => {
            const isEditing = editingId === review.id;
            const primaryImage =
              review.product?.images?.find((i) => i.isPrimary) ??
              review.product?.images?.[0];

            return (
              <div key={review.id} className={styles.reviewSettingsCard}>
                {/* Product info row */}
                <div className={styles.reviewProductRow}>
                  <div className={styles.reviewProductThumb}>
                    {primaryImage ? (
                      <img src={primaryImage.url} alt={review.product?.name} />
                    ) : (
                      <span>🖼️</span>
                    )}
                  </div>
                  <div className={styles.reviewProductInfo}>
                    <Link
                      href={`/shop/products/${review.productId}`}
                      className={styles.reviewProductName}
                    >
                      {review.product?.name ?? "Unknown Product"}
                    </Link>
                    <span className={styles.reviewDate}>
                      {new Date(review.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>

                  {/* Action buttons — only show when not editing */}
                  {!isEditing && (
                    <div className={styles.reviewCardActions}>
                      <button
                        className={styles.btnSecondary}
                        onClick={() => handleStartEdit(review)}
                      >
                        Edit
                      </button>
                      <button
                        className={styles.btnDanger}
                        onClick={() => handleDelete(review.id)}
                        disabled={deletingId === review.id}
                      >
                        {deletingId === review.id ? "…" : "Delete"}
                      </button>
                    </div>
                  )}
                </div>

                {/* Review body — display or edit */}
                {isEditing ? (
                  <div className={styles.reviewEditBlock}>
                    <div className={styles.reviewStarsRow}>
                      {renderStars(editRating, true)}
                      <span className={styles.reviewRatingLabel}>
                        {editRating}/5
                      </span>
                    </div>
                    <textarea
                      className={styles.reviewEditTextarea}
                      value={editBody}
                      onChange={(e) => setEditBody(e.target.value)}
                      rows={3}
                      placeholder="Share your experience…"
                    />
                    <div className={styles.reviewEditActions}>
                      <button
                        className={styles.btnPrimary}
                        onClick={() => handleSaveEdit(review.id)}
                        disabled={saving || editRating === 0}
                      >
                        {saving ? "Saving…" : "Save"}
                      </button>
                      <button
                        className={styles.btnSecondary}
                        onClick={handleCancelEdit}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className={styles.reviewDisplayBlock}>
                    <div className={styles.reviewStarsRow}>
                      {renderStars(review.rating)}
                    </div>
                    <p className={styles.reviewBody}>{review.body}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
