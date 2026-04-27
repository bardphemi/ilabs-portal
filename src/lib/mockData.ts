import type { DashboardMetrics, Profile, ProfileFilters, ProfilesResponse, SessionResponse, TeamName } from "./types";

export const mockMetrics: DashboardMetrics = {
  activeProfiles: 172,
  pendingReviews: 19,
  searchRequestsToday: 408,
  completionRate: "94%"
};

const teams: TeamName[] = ["Engineering", "Product", "Design", "Support"];
const statuses: Array<Profile["status"]> = ["active", "pending", "inactive"];

const ALL_PROFILES: Profile[] = Array.from({ length: 52 }, (_, index) => {
  const id = index + 1;

  return {
    id,
    name: `User ${id}`,
    email: `user${id}@example.com`,
    team: teams[index % teams.length],
    status: statuses[index % statuses.length],
    bio: "Works across core product and customer delivery initiatives."
  };
});

export function mockProfiles({ page = 1, pageSize = 10, status = "all", team = "all" }: ProfileFilters): ProfilesResponse {
  let filtered = [...ALL_PROFILES];

  if (status !== "all") {
    filtered = filtered.filter((profile) => profile.status === status);
  }

  if (team !== "all") {
    filtered = filtered.filter((profile) => profile.team === team);
  }

  const total = filtered.length;
  const offset = (Number(page) - 1) * Number(pageSize);
  const items = filtered.slice(offset, offset + Number(pageSize));

  return {
    items,
    pagination: {
      page: Number(page),
      pageSize: Number(pageSize),
      total,
      totalPages: Math.max(1, Math.ceil(total / Number(pageSize)))
    }
  };
}

export function mockProfileById(profileId: string): Profile | null {
  return ALL_PROFILES.find((profile) => profile.id === Number(profileId)) || null;
}

export function mockSearch(query: string): Profile[] {
  if (!query) {
    return [];
  }

  const lower = query.toLowerCase();
  return ALL_PROFILES.filter((profile) => {
    return (
      profile.name.toLowerCase().includes(lower) ||
      profile.email.toLowerCase().includes(lower) ||
      profile.team.toLowerCase().includes(lower)
    );
  }).slice(0, 12);
}

export const mockSession: SessionResponse = {
  authenticated: true,
  user: {
    name: "Portal User",
    email: "portal.user@example.com"
  }
};
