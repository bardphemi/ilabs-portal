import { useEffect, useState } from "react";
import { fetchDashboardMetrics } from "../lib/api";
import { mockMetrics } from "../lib/mockData";
import type { DashboardMetrics } from "../lib/types";

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<DashboardMetrics>(mockMetrics);

  useEffect(() => {
    let mounted = true;
    async function loadMetrics() {
      try {
        const data = await fetchDashboardMetrics();
        if (mounted && data) {
          setMetrics(data);
        }
      } catch {
        // Keep mock metrics in empty-backend setups.
      }
    }

    void loadMetrics();

    return () => {
      mounted = false;
    };
  }, []);

  const cards = [
    { label: "Active Profiles", value: metrics.activeProfiles },
    { label: "Pending Reviews", value: metrics.pendingReviews },
    { label: "Search Requests Today", value: metrics.searchRequestsToday },
    { label: "Completion Rate", value: metrics.completionRate }
  ];

  return (
    <div>
      <h1>Dashboard</h1>
      <p className="muted">A quick snapshot of portal activity.</p>
      <div className="metric-grid">
        {cards.map((card) => (
          <article className="metric-card" key={card.label}>
            <p className="metric-label">{card.label}</p>
            <p className="metric-value">{card.value}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
