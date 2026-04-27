import { NavLink, Outlet } from "react-router-dom";
import { useSession } from "../lib/session";

const navItems = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/profiles", label: "Profiles" },
  { to: "/search", label: "Search" },
  { to: "/account", label: "Account" }
];

export default function PortalLayout() {
  const { user, signOut } = useSession();

  return (
    <div className="portal-shell">
      <aside className="sidebar">
        <div className="brand">iLabs Portal</div>
        <nav>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="content-area">
        <header className="topbar">
          <div>
            <p className="topbar-label">Signed in as</p>
            <p className="topbar-user">{user?.name || "Unknown User"}</p>
          </div>
          <button className="btn btn-secondary" onClick={signOut} type="button">
            Sign out
          </button>
        </header>
        <section className="page-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
