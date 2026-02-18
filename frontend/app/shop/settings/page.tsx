"use client";

import { useState, useEffect } from "react";
import styles from "@/app/styles/shop.module.css";
import { User } from "@/app/common/types/user/user.type";

export default function SettingsPage() {
  const [user, setUser] = useState<User | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const response = await fetch("/api/auth/me");
      const data = await response.json();
      if (data.success) {
        setUser(data.data);
        setName(data.data.name);
        setEmail(data.data.email);
      }
    } catch (error) {
      console.error("Failed to fetch profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async () => {
    try {
      const response = await fetch("/api/auth/profile", {
        method: "PUT",
        body: JSON.stringify({ name, email }),
      });
      const data = await response.json();
      if (data.success) {
        alert("Profile updated successfully");
        setUser(data.data);
      }
    } catch (error) {
      console.error("Failed to update profile:", error);
    }
  };

  if (loading) return <div>Loading settings...</div>;

  return (
    <div className={styles.shopContainer}>
      <h1>Profile Settings</h1>

      <div className={styles.formGroup}>
        <label>Name</label>
        <input
          type="text"
          className={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className={styles.formGroup}>
        <label>Email</label>
        <input
          type="email"
          className={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <button className={styles.btnPrimary} onClick={handleUpdateProfile}>
        Save Changes
      </button>
    </div>
  );
}
