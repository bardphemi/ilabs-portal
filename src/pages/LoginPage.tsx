import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import { beginGithubOAuth } from "../lib/api";

export default function LoginPage() {
  const location = useLocation();

  const redirectTo = useMemo(() => {
    const params = new URLSearchParams(location.search);
    return params.get("redirect") || "/dashboard";
  }, [location.search]);

  function handleGitHubLogin(): void {
    const redirectParam = encodeURIComponent(redirectTo);
    sessionStorage.setItem("post_login_redirect", redirectTo);
    window.history.replaceState({}, "", `/login?redirect=${redirectParam}`);
    beginGithubOAuth();
  }

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <h1>Welcome to iLabs Portal</h1>
        <p>Use your GitHub account to securely access your workspace.</p>
        <button className="btn btn-primary" type="button" onClick={handleGitHubLogin}>
          Continue with GitHub
        </button>
        <p className="auth-footnote">
          Sessions use HTTP-only cookies. Sensitive tokens are never exposed to JavaScript.
        </p>
      </div>
    </div>
  );
}
