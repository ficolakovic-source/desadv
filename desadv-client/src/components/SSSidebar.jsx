import { NavLink } from "react-router-dom";
import { useEffect, useRef } from "react";

export default function Sidebar({ open, setOpen }) {
  const hideTimer = useRef(null);

  function clearHide() {
    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
  }

  function show() {
    clearHide();
    setOpen(true);
  }

  function hideWithDelay() {
    clearHide();
    hideTimer.current = setTimeout(() => setOpen(false), 320);
  }

  useEffect(() => {
    // sigurnost: kad se menja ruta, zatvori sidebar
    return () => clearHide();
  }, []);

  return (
    <>
      {/* Edge trigger zona (uvek prisutna) */}
      <div className="sbEdge" onMouseEnter={show} />

      <aside
        className={`sidebar ${open ? "open" : ""}`}
        onMouseEnter={show}
        onMouseLeave={hideWithDelay}
      >
        <div className="sidebarHead">
          <div className="sidebarTitle">DESADV</div>
          <div className="sidebarSub">Navigation</div>
        </div>

        <nav className="sidebarNav">
          <NavLink
            to="/"
            className={({ isActive }) => `navItem ${isActive ? "active" : ""}`}
          >
            Overview
          </NavLink>

          <NavLink
            to="/upload"
            className={({ isActive }) => `navItem ${isActive ? "active" : ""}`}
          >
            Upload
          </NavLink>
        </nav>
      </aside>
    </>
  );
}
