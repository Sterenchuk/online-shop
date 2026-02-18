import { apiGet } from "./api";

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
}

const CACHE_KEY = "currentUser";

export async function getCurrentUser(): Promise<CurrentUser | null> {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      return JSON.parse(cached) as CurrentUser;
    }

    const data = await apiGet("/auth/me");
    if (data.success && data.user) {
      localStorage.setItem(CACHE_KEY, JSON.stringify(data.user));
      return data.user as CurrentUser;
    }

    return null;
  } catch {
    return null;
  }
}

export function clearCurrentUser() {
  localStorage.removeItem(CACHE_KEY);
}
