export type ProfileStatus = "active" | "pending" | "inactive";
export type TeamName = "Engineering" | "Product" | "Design" | "Support";

export interface User {
  name: string;
  email: string;
}

export interface SessionResponse {
  authenticated: boolean;
  user: User | null;
}

export interface DashboardMetrics {
  activeProfiles: number;
  pendingReviews: number;
  searchRequestsToday: number;
  completionRate: string;
}

export interface Profile {
  id: number;
  name: string;
  email: string;
  team: TeamName;
  status: ProfileStatus;
  bio: string;
}

export interface Pagination {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface ProfilesResponse {
  items: Profile[];
  pagination: Pagination;
}

export interface ProfileFilters {
  page: number;
  pageSize: number;
  status: ProfileStatus | "all";
  team: TeamName | "all";
}

export interface CsrfResponse {
  csrfToken: string;
}

export interface AccountUpdatePayload {
  name: string;
}
