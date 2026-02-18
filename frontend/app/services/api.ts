import { authService } from "./auth.service";

const API = process.env.NEXT_PUBLIC_API_URL;

let isRefreshing = false;
let refreshPromise: Promise<void> | null = null;
let refreshQueue: Array<() => void> = [];

function processRefreshQueue() {
  refreshQueue.forEach((callback) => callback());
  refreshQueue = [];
}

/**
 * Enhanced API fetch with automatic token refresh on 401
 *
 * How it works:
 * 1. Makes the initial request
 * 2. If 401 (Unauthorized) is received AND retry is true:
 *    - Checks if a refresh is already in progress
 *    - If not, starts a refresh request to get new access token
 *    - Queues all other requests to retry after refresh completes
 *    - Retries the original request with new token
 * 3. If refresh fails, redirects to login
 *
 * @param endpoint - API endpoint path (e.g., "/api/products")
 * @param options - Fetch options (method, body, headers, etc.)
 * @param retry - Whether to retry with refresh on 401 (default: true)
 */
export async function apiFetch(
  endpoint: string,
  options: RequestInit = {},
  retry = true,
): Promise<Response> {
  const response = await fetch(`${API}${endpoint}`, {
    ...options,
    credentials: "include",
  });

  if (response.status !== 401 || !retry) {
    return response;
  }

  try {
    if (!isRefreshing) {
      isRefreshing = true;
      refreshPromise = authService.refresh();
    }

    if (refreshPromise) {
      await refreshPromise;
    }

    processRefreshQueue();
    isRefreshing = false;
    refreshPromise = null;

    return apiFetch(endpoint, options, false);
  } catch (err) {
    isRefreshing = false;
    refreshPromise = null;
    refreshQueue = [];

    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      window.location.href = "/auth/login";
    }

    throw new Error("Session expired. Please log in again.");
  }
}

export async function apiGet(endpoint: string) {
  const response = await apiFetch(endpoint, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Request failed");
  }

  return response.json();
}

export async function apiPost(endpoint: string, data?: any) {
  const response = await apiFetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: data ? JSON.stringify(data) : undefined,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Request failed");
  }

  return response.json();
}

export async function apiPut(endpoint: string, data?: any) {
  const response = await apiFetch(endpoint, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: data ? JSON.stringify(data) : undefined,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Request failed");
  }

  return response.json();
}

export async function apiDelete(endpoint: string) {
  const response = await apiFetch(endpoint, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Request failed");
  }

  return response.json();
}
