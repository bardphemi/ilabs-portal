import type { PropsWithChildren } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useSession } from "../lib/session";

export default function ProtectedRoute({ children }: PropsWithChildren) {
  const { loading, authenticated } = useSession();
  const location = useLocation();

  if (loading) {
    return <div className="center-panel">Loading your portal...</div>;
  }

  if (!authenticated) {
    const params = new URLSearchParams({ redirect: location.pathname });
    return <Navigate to={`/login?${params.toString()}`} replace />;
  }

  return <>{children}</>;
}
