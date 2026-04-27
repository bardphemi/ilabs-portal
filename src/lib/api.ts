import type {
  AccountUpdatePayload,
  CsrfResponse,
  DashboardMetrics,
  Profile,
  ProfileFilters,
  ProfilesResponse,
  SessionResponse
} from "./types";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

let csrfTokenCache: string | null = null;

async function request<T>(path: string, options: RequestInit = {}): Promise<T | null> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  if (!response.ok) {
    const message = await safeReadError(response);
    throw new Error(message || `Request failed: ${response.status}`);
  }

  const hasJson = response.headers.get("content-type")?.includes("application/json");
  return hasJson ? ((await response.json()) as T) : null;
}

async function safeReadError(response: Response): Promise<string | null> {
  try {
    const payload = (await response.json()) as { message?: string };
    return payload?.message ?? null;
  } catch {
    return null;
  }
}

export async function getCsrfToken(): Promise<string | null> {
  if (csrfTokenCache) {
    return csrfTokenCache;
  }

  const data = await request<CsrfResponse>("/auth/csrf", { method: "GET" });
  csrfTokenCache = data?.csrfToken || null;
  return csrfTokenCache;
}

export async function ensureSession(): Promise<SessionResponse | null> {
  return request<SessionResponse>("/auth/session", { method: "GET" });
}

export async function logout(): Promise<void> {
  const csrfToken = await getCsrfToken();
  await request<unknown>("/auth/logout", {
    method: "POST",
    headers: {
      ...(csrfToken ? { "X-CSRF-Token": csrfToken } : {})
    }
  });
}

export async function updateAccount(payload: AccountUpdatePayload): Promise<void> {
  const csrfToken = await getCsrfToken();
  await request<unknown>("/account", {
    method: "PATCH",
    headers: {
      ...(csrfToken ? { "X-CSRF-Token": csrfToken } : {})
    },
    body: JSON.stringify(payload)
  });
}

export async function fetchDashboardMetrics(): Promise<DashboardMetrics | null> {
  return request<DashboardMetrics>("/metrics", { method: "GET" });
}

export async function fetchProfiles(params: ProfileFilters): Promise<ProfilesResponse | null> {
  const query = new URLSearchParams({
    page: String(params.page),
    pageSize: String(params.pageSize),
    status: params.status,
    team: params.team
  });
  return request<ProfilesResponse>(`/profiles?${query.toString()}`, { method: "GET" });
}

export async function fetchProfileById(profileId: string): Promise<Profile | null> {
  return request<Profile>(`/profiles/${profileId}`, { method: "GET" });
}

export async function searchProfiles(query: string): Promise<Profile[] | null> {
  const params = new URLSearchParams({ q: query });
  return request<Profile[]>(`/search?${params.toString()}`, { method: "GET" });
}

export function beginGithubOAuth(): void {
  window.location.assign(`${API_BASE_URL}/auth/github`);
}

export { API_BASE_URL };
