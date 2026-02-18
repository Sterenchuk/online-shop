"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { apiGet, apiPost, apiPut, apiDelete } from "@/app/services/api";
import {
  getCurrentUser,
  CurrentUser,
} from "@/app/services/current-user.service";
import { Product } from "@/app/common/types/product/product.type";
import styles from "@/app/styles/product.module.css";

interface Review {
  id: string;
  userId: string;
  productId: string;
  rating: number;
  body: string;
  createdAt: string;
  user?: {
    name: string;
  };
}

export default function ProductDetailPage() {
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [cartLoading, setCartLoading] = useState(false);
  const [cartSuccess, setCartSuccess] = useState(false);

  // Review form — shared for both new and edit
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewHover, setReviewHover] = useState(0);
  const [reviewBody, setReviewBody] = useState("");
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [deletingReviewId, setDeletingReviewId] = useState<string | null>(null);

  useEffect(() => {
    fetchProduct();
    fetchReviews();
  }, [params.id]);

  useEffect(() => {
    getCurrentUser().then(setCurrentUser);
  }, []);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiGet(`/products/${params.id}/images`);
      if (data.success) {
        setProduct(data.data);
      } else {
        setError("Product not found");
      }
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Failed to fetch product",
      );
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const data = await apiGet(`/reviews/product/${params.id}`);
      if (data.success) {
        setReviews(data.data);
      }
    } catch (error) {
      console.error("Failed to fetch reviews:", error);
    }
  };

  const myReview = currentUser
    ? (reviews.find((r) => r.userId === currentUser.id) ?? null)
    : null;
  console.log(reviews, myReview);
  const handleAddToCart = async () => {
    if (!product) return;
    try {
      setCartLoading(true);
      const response = await apiPost("/cart/items", {
        productId: product.id,
        quantity,
      });
      if (response.success) {
        setCartSuccess(true);
        const current = parseInt(localStorage.getItem("cartCount") || "0");
        localStorage.setItem("cartCount", (current + quantity).toString());
        setTimeout(() => setCartSuccess(false), 2500);
      }
    } catch (error) {
      console.error("Failed to add to cart:", error);
    } finally {
      setCartLoading(false);
    }
  };

  const handleStartEdit = (review: Review) => {
    setEditingReviewId(review.id);
    setReviewRating(review.rating);
    setReviewBody(review.body);
    setReviewError(null);
    setShowReviewForm(true);
    // Scroll to form
    setTimeout(() => {
      document
        .getElementById("review-form")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 50);
  };

  const handleCancelReview = () => {
    setShowReviewForm(false);
    setEditingReviewId(null);
    setReviewRating(0);
    setReviewBody("");
    setReviewError(null);
  };

  const handleSubmitReview = async () => {
    if (!product || reviewRating === 0) return;
    try {
      setReviewSubmitting(true);
      setReviewError(null);

      let response;
      if (editingReviewId) {
        // NOTE: adjust endpoint if yours differs — e.g. PATCH /reviews/:id
        response = await apiPut(`/reviews/${editingReviewId}`, {
          rating: reviewRating,
          body: reviewBody,
        });
      } else {
        // NOTE: adjust endpoint if yours differs — e.g. POST /products/:id/reviews
        response = await apiPost("/reviews", {
          productId: product.id,
          rating: reviewRating,
          body: reviewBody,
        });
      }

      if (response.success) {
        setReviewSuccess(true);
        handleCancelReview();
        fetchReviews();
        setTimeout(() => setReviewSuccess(false), 3000);
      }
    } catch (error) {
      setReviewError(
        error instanceof Error ? error.message : "Failed to submit review",
      );
    } finally {
      setReviewSubmitting(false);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    try {
      setDeletingReviewId(reviewId);
      // NOTE: adjust endpoint if yours differs — e.g. DELETE /reviews/:id
      const response = await apiDelete(`/reviews/${reviewId}`);
      if (response.success) {
        fetchReviews();
      }
    } catch (error) {
      console.error("Failed to delete review:", error);
    } finally {
      setDeletingReviewId(null);
    }
  };

  const formatPrice = (cents: number) => {
    return (cents / 100).toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });
  };

  const renderStars = (rating: number, interactive = false, size = "md") => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      const filled = interactive
        ? i <= (reviewHover || reviewRating)
        : i <= Math.round(rating);
      stars.push(
        <button
          key={i}
          type="button"
          className={`${styles.star} ${styles[`star_${size}`]} ${filled ? styles.starFilled : styles.starEmpty} ${interactive ? styles.starInteractive : ""}`}
          onClick={
            interactive
              ? () => {
                  setReviewRating(i);
                  setShowReviewForm(true);
                }
              : undefined
          }
          onMouseEnter={interactive ? () => setReviewHover(i) : undefined}
          onMouseLeave={interactive ? () => setReviewHover(0) : undefined}
          aria-label={
            interactive ? `Rate ${i} star${i > 1 ? "s" : ""}` : undefined
          }
          tabIndex={interactive ? 0 : -1}
        >
          ★
        </button>,
      );
    }
    return stars;
  };

  if (loading) {
    return (
      <div className={styles.loadingState}>
        <div className={styles.loadingDots}>
          <span />
          <span />
          <span />
        </div>
        <p>Loading product…</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className={styles.errorState}>
        <div className={styles.errorIcon}>✕</div>
        <h2>{error || "Product not found"}</h2>
        <Link href="/shop" className={styles.backLink}>
          ← Back to Shop
        </Link>
      </div>
    );
  }

  const images =
    product.images && product.images.length > 0 ? product.images : null;
  const sortedImages = images
    ? [...images].sort((a, b) => (b.isPrimary ? 1 : 0) - (a.isPrimary ? 1 : 0))
    : null;

  return (
    <div className={styles.pageWrapper}>
      <header className={styles.pageHeader}>
        <Link href="/shop" className={styles.logo}>
          Aurum.
        </Link>
        <Link href="/shop" className={styles.backLink}>
          ← Back to Shop
        </Link>
      </header>

      <div className={styles.productLayout}>
        {/* ── IMAGE GALLERY ── */}
        <div className={styles.gallerySection}>
          <div className={styles.mainImageWrapper}>
            {sortedImages ? (
              <img
                src={sortedImages[selectedImage]?.url}
                alt={product.name}
                className={styles.mainImage}
              />
            ) : (
              <div className={styles.mainImagePlaceholder}>🖼️</div>
            )}
            {product.stock === 0 && (
              <div className={styles.outOfStockOverlay}>Out of Stock</div>
            )}
          </div>

          {sortedImages && sortedImages.length > 1 && (
            <div className={styles.thumbnailStrip}>
              {sortedImages.map((img, idx) => (
                <button
                  key={img.id || idx}
                  className={`${styles.thumbnail} ${selectedImage === idx ? styles.thumbnailActive : ""}`}
                  onClick={() => setSelectedImage(idx)}
                >
                  <img src={img.url} alt={`${product.name} angle ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── PRODUCT INFO ── */}
        <div className={styles.infoSection}>
          <h1 className={styles.productName}>{product.name}</h1>

          <div className={styles.ratingRow}>
            <div className={styles.starsDisplay}>
              {/*
                Stars are interactive only if the user is logged in
                AND hasn't left a review yet. If they have one, stars
                are display-only — they edit via the card button instead.
              */}
              {renderStars(
                product.averageRating || 0,
                !!currentUser && !myReview,
              )}
            </div>
            <span className={styles.reviewCount}>
              {product.reviewCount
                ? `${parseFloat(String(product.averageRating ?? 0)).toFixed(1)} · ${product.reviewCount} review${product.reviewCount !== 1 ? "s" : ""}`
                : "No reviews yet"}
            </span>
          </div>

          {reviewRating > 0 && !showReviewForm && !myReview && (
            <p className={styles.ratingHint}>
              Click again to write your review ↓
            </p>
          )}

          <p className={styles.productDescription}>{product.description}</p>
          <div className={styles.priceTag}>{formatPrice(product.price)}</div>
          <div className={styles.salesCount}>{product.salesCount} sold</div>

          <div className={styles.stockBadge} data-instock={product.stock > 0}>
            {product.stock > 0
              ? `✓ ${product.stock} in stock`
              : "✕ Out of stock"}
          </div>

          <div className={styles.purchaseRow}>
            <div className={styles.quantityControl}>
              <button
                className={styles.qtyBtn}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1 || product.stock === 0}
              >
                −
              </button>
              <input
                type="text"
                inputMode="numeric"
                className={styles.qtyInput}
                value={quantity}
                onChange={(e) => {
                  const val = parseInt(e.target.value.replace(/\D/g, "")) || 1;
                  setQuantity(Math.min(Math.max(1, val), product.stock));
                }}
                disabled={product.stock === 0}
              />
              <button
                className={styles.qtyBtn}
                onClick={() =>
                  setQuantity((q) => Math.min(q + 1, product.stock))
                }
                disabled={quantity >= product.stock || product.stock === 0}
              >
                +
              </button>
            </div>

            <button
              className={`${styles.addToCartBtn} ${cartSuccess ? styles.addToCartSuccess : ""}`}
              onClick={handleAddToCart}
              disabled={product.stock === 0 || cartLoading}
            >
              {cartLoading
                ? "Adding…"
                : cartSuccess
                  ? "✓ Added!"
                  : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>

      {/* ── REVIEWS SECTION ── */}
      <section className={styles.reviewsSection}>
        <div className={styles.reviewsHeader}>
          <h2 className={styles.reviewsTitle}>Product Reviews</h2>
          {reviewSuccess && (
            <div className={styles.reviewSuccessBanner}>
              ✓ {editingReviewId ? "Review updated!" : "Review submitted!"}
            </div>
          )}
        </div>

        {/* ── REVIEW FORM (new or edit) ── */}
        {showReviewForm && (
          <div id="review-form" className={styles.reviewForm}>
            <h3 className={styles.reviewFormTitle}>
              {editingReviewId ? "Edit your review" : "Write a review"}{" "}
              <span className={styles.ratingPreview}>{reviewRating}/5</span>
            </h3>
            <div
              className={styles.starsDisplay}
              style={{ marginBottom: "16px" }}
            >
              {renderStars(reviewRating, true, "lg")}
            </div>
            <textarea
              className={styles.reviewTextarea}
              placeholder="Share your experience with this product…"
              value={reviewBody}
              onChange={(e) => setReviewBody(e.target.value)}
              rows={4}
            />
            {reviewError && (
              <p className={styles.reviewErrorMsg}>{reviewError}</p>
            )}
            <div className={styles.reviewFormActions}>
              <button
                className={styles.reviewSubmitBtn}
                onClick={handleSubmitReview}
                disabled={reviewSubmitting || reviewRating === 0}
              >
                {reviewSubmitting
                  ? "Saving…"
                  : editingReviewId
                    ? "Save Changes"
                    : "Submit Review"}
              </button>
              <button
                className={styles.reviewCancelBtn}
                onClick={handleCancelReview}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* ── PROMPT TO RATE — only shown if no review yet ── */}
        {!showReviewForm && currentUser && !myReview && (
          <div className={styles.reviewPrompt}>
            <span className={styles.reviewPromptText}>
              Tap a star to leave a review:
            </span>
            <div className={styles.starsDisplay}>
              {renderStars(0, true, "lg")}
            </div>
          </div>
        )}

        {/* ── REVIEWS LIST ── */}
        {reviews.length > 0 ? (
          <div className={styles.reviewsList}>
            {reviews.map((review) => {
              const isOwn = currentUser?.id === review.userId;
              return (
                <div
                  key={review.id}
                  className={`${styles.reviewCard} ${isOwn ? styles.reviewCardOwn : ""}`}
                >
                  <div className={styles.reviewCardHeader}>
                    <div className={styles.reviewerAvatar}>
                      {(review.user?.name || "U")[0].toUpperCase()}
                    </div>
                    <div>
                      <div className={styles.reviewerName}>
                        {review.user?.name || "Anonymous"}
                        {isOwn && (
                          <span className={styles.yourReviewBadge}>
                            Your review
                          </span>
                        )}
                      </div>
                      <div className={styles.reviewDate}>
                        {new Date(review.createdAt).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          },
                        )}
                      </div>
                    </div>
                    <div className={styles.reviewStars}>
                      {renderStars(review.rating)}
                    </div>
                  </div>

                  <p className={styles.reviewComment}>{review.body}</p>

                  {/* Edit / Delete only on own review */}
                  {isOwn && (
                    <div className={styles.reviewActions}>
                      <button
                        className={styles.reviewEditBtn}
                        onClick={() => handleStartEdit(review)}
                        disabled={showReviewForm}
                      >
                        Edit
                      </button>
                      <button
                        className={styles.reviewDeleteBtn}
                        onClick={() => handleDeleteReview(review.id)}
                        disabled={deletingReviewId === review.id}
                      >
                        {deletingReviewId === review.id
                          ? "Deleting…"
                          : "Delete"}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className={styles.noReviews}>
            <p>No reviews yet. Be the first to share your thoughts!</p>
          </div>
        )}
      </section>
    </div>
  );
}
