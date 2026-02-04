import { Link, Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/SSSidebar";

export default function Layout() {
  const location = useLocation();

  const linkStyle = (active) => ({
    display: "block",
    padding: "10px 12px",
    borderRadius: 12,
    textDecoration: "none",
    border: "1px solid rgba(255,255,255,.10)",
    background: active ? "rgba(79,140,255,.18)" : "transparent",
  });

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <aside
        style={{
          width: 240,
          padding: 18,
          borderRight: "1px solid rgba(255,255,255,.10)",
          background: "rgba(255,255,255,.02)",
        }}
      >
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontWeight: 800 }}>DESADV</div>
          <div className="sub">Data import & validation</div>
        </div>

        <nav style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <Link to="/" style={linkStyle(location.pathname === "/")}>
            <img src="/menu.png" alt="" className="navIcon" /> Overview
          </Link>
          <Link to="/upload" style={linkStyle(location.pathname === "/upload")}>
            <img src="/upload.png" className="navIcon" alt="" />
            <span>Upload </span>
          </Link>
        </nav>
      </aside>

      <main style={{ flex: 1 }}>
        <div className="container">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
