"use client";

import { useState } from "react";
import { apiPut } from "@/app/services/api";
import styles from "@/app/styles/settings.module.css";

export default function SecuritySettingsPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleChangePassword = async () => {
    setError(null);
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (newPassword.length < 8) {
      setError("New password must be at least 8 characters");
      return;
    }
    try {
      setSaving(true);
      const data = await apiPut("/users/password", {
        currentPassword,
        newPassword,
      });
      if (data.success) {
        setSuccess(true);
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setTimeout(() => setSuccess(false), 3000);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to change password");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={styles.settingsPage}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Security</h1>
      </div>

      {error && <div className={styles.errorBanner}>{error}</div>}
      {success && (
        <div className={styles.successBanner}>
          ✓ Password changed successfully
        </div>
      )}

      <div className={styles.sectionCard}>
        <h2 className={styles.sectionTitle}>Change Password</h2>

        <div className={styles.formGrid} style={{ gridTemplateColumns: "1fr" }}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Current Password</label>
            <input
              type="password"
              className={styles.input}
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>New Password</label>
            <input
              type="password"
              className={styles.input}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Confirm New Password</label>
            <input
              type="password"
              className={styles.input}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
        </div>

        <button
          className={styles.btnPrimary}
          onClick={handleChangePassword}
          disabled={
            saving || !currentPassword || !newPassword || !confirmPassword
          }
        >
          {saving ? "Saving…" : "Change Password"}
        </button>
      </div>
    </div>
  );
}
