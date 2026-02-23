"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { apiGet, apiPut } from "@/app/services/api";
import { getCurrentUser } from "@/app/services/current-user.service";
import styles from "@/app/styles/settings.module.css";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  reviewCount?: number;
  orderCount?: number;
}

export default function ProfileSettingsPage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError(null);

      const user = await getCurrentUser();
      if (!user?.id) throw new Error("Not authenticated");

      const data = await apiGet(`/users/${user.id}`);
      if (data.success) {
        setProfile(data.data);
        setName(data.data.name);
        setEmail(data.data.email);
      }

      const reviewsData = await apiGet(`/reviews/user`);
      if (reviewsData.success) {
        setProfile(
          (prev) => prev && { ...prev, reviewCount: reviewsData.data.length },
        );
      }

      const ordersData = await apiGet(`/orders`);
      if (ordersData.success) {
        setProfile(
          (prev) => prev && { ...prev, orderCount: ordersData.data.length },
        );
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!profile) return;
    try {
      setSaving(true);
      setError(null);
      setSuccess(false);

      const data = await apiPut(`/users/${profile.id}`, { name, email });
      if (data.success) {
        setProfile(data.data);
        const cached = JSON.parse(localStorage.getItem("currentUser") || "{}");
        localStorage.setItem(
          "currentUser",
          JSON.stringify({ ...cached, name, email }),
        );
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const initials = name
    ? name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "?";

  const memberSince = profile?.createdAt
    ? new Date(profile.createdAt).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : null;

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
      {/* ── PROFILE HERO ── */}
      <div className={styles.profileHero}>
        <div className={styles.profileAvatar}>{initials}</div>
        <div className={styles.profileMeta}>
          <h1 className={styles.profileName}>{profile?.name || "—"}</h1>
          <p className={styles.profileEmail}>{profile?.email || "—"}</p>
          {memberSince && (
            <p className={styles.profileSince}>Member since {memberSince}</p>
          )}
        </div>

        <div className={styles.profileStats}>
          <div className={styles.profileStat}>
            <span className={styles.profileStatValue}>
              {profile?.orderCount ?? 0}
            </span>
            <span className={styles.profileStatLabel}>Orders</span>
          </div>
          <div className={styles.profileStatDivider} />
          <div className={styles.profileStat}>
            <span className={styles.profileStatValue}>
              {profile?.reviewCount ?? 0}
            </span>
            <span className={styles.profileStatLabel}>Reviews</span>
          </div>
        </div>
      </div>

      {/* ── EDIT FORM ── */}
      <div className={styles.sectionCard}>
        <h2 className={styles.sectionTitle}>Personal Information</h2>

        {error && <div className={styles.errorBanner}>{error}</div>}
        {success && (
          <div className={styles.successBanner}>✓ Profile updated</div>
        )}

        <div className={styles.formGrid}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Full Name</label>
            <input
              type="text"
              className={styles.input}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Email Address</label>
            <input
              type="email"
              className={styles.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
            />
          </div>
        </div>

        <button
          className={styles.btnPrimary}
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? "Saving…" : "Save Changes"}
        </button>
      </div>

      {/* ── QUICK LINKS ── */}
      <div className={styles.quickLinks}>
        <Link href="/shop/settings/reviews" className={styles.quickLinkCard}>
          <span className={styles.quickLinkIcon}>✦</span>
          <div>
            <div className={styles.quickLinkTitle}>My Reviews</div>
            <div className={styles.quickLinkSub}>
              View and edit your product reviews
            </div>
          </div>
          <span className={styles.quickLinkArrow}>→</span>
        </Link>

        <Link href="/shop/orders" className={styles.quickLinkCard}>
          <span className={styles.quickLinkIcon}>◈</span>
          <div>
            <div className={styles.quickLinkTitle}>Order History </div>
            <div className={styles.quickLinkSub}>
              Track and manage your past orders
            </div>
          </div>
          <span className={styles.quickLinkArrow}>→</span>
        </Link>
      </div>
    </div>
  );
}
