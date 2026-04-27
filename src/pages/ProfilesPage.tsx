import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { fetchProfiles } from "../lib/api";
import { mockProfiles } from "../lib/mockData";
import type { ProfileFilters, ProfilesResponse } from "../lib/types";

const PAGE_SIZE = 10;

export default function ProfilesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ProfilesResponse>(() => mockProfiles({ page: 1, pageSize: PAGE_SIZE, status: "all", team: "all" }));

  const filters = useMemo<ProfileFilters>(() => {
    const statusParam = searchParams.get("status");
    const teamParam = searchParams.get("team");

    return {
      page: Number(searchParams.get("page") || 1),
      pageSize: PAGE_SIZE,
      status: statusParam === "active" || statusParam === "pending" || statusParam === "inactive" ? statusParam : "all",
      team:
        teamParam === "Engineering" ||
        teamParam === "Product" ||
        teamParam === "Design" ||
        teamParam === "Support"
          ? teamParam
          : "all"
    };
  }, [searchParams]);

  useEffect(() => {
    let mounted = true;

    async function loadProfiles() {
      setLoading(true);
      try {
        const data = await fetchProfiles(filters);
        if (mounted && data) {
          setResult(data);
        }
      } catch {
        if (mounted) {
          setResult(mockProfiles(filters));
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    void loadProfiles();

    return () => {
      mounted = false;
    };
  }, [filters]);

  function updateFilter(name: "page" | "status" | "team", value: string) {
    const next = new URLSearchParams(searchParams);
    next.set(name, value);
    if (name !== "page") {
      next.set("page", "1");
    }
    setSearchParams(next);
  }

  function goToPage(page: number) {
    updateFilter("page", String(page));
  }

  return (
    <div>
      <h1>Profiles</h1>
      <p className="muted">Filter and browse user profiles.</p>

      <div className="controls">
        <label>
          Status
          <select value={filters.status} onChange={(event) => updateFilter("status", event.target.value)}>
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
            <option value="inactive">Inactive</option>
          </select>
        </label>

        <label>
          Team
          <select value={filters.team} onChange={(event) => updateFilter("team", event.target.value)}>
            <option value="all">All</option>
            <option value="Engineering">Engineering</option>
            <option value="Product">Product</option>
            <option value="Design">Design</option>
            <option value="Support">Support</option>
          </select>
        </label>
      </div>

      {loading ? <p>Loading profiles...</p> : null}

      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Team</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {result.items.map((profile) => (
            <tr key={profile.id}>
              <td>
                <Link to={`/profiles/${profile.id}`}>{profile.name}</Link>
              </td>
              <td>{profile.email}</td>
              <td>{profile.team}</td>
              <td>
                <span className={`status ${profile.status}`}>{profile.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button
          type="button"
          className="btn btn-secondary"
          disabled={filters.page <= 1}
          onClick={() => goToPage(filters.page - 1)}
        >
          Previous
        </button>
        <p>
          Page {result.pagination.page} of {result.pagination.totalPages}
        </p>
        <button
          type="button"
          className="btn btn-secondary"
          disabled={filters.page >= result.pagination.totalPages}
          onClick={() => goToPage(filters.page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
