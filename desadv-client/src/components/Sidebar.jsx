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
            <svg className="navIcon">
              {" "}
              <line
                x1="3"
                y1="6"
                x2="21"
                y2="6"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />{" "}
              <line
                x1="3"
                y1="12"
                x2="21"
                y2="12"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />{" "}
              <line
                x1="3"
                y1="18"
                x2="21"
                y2="18"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />{" "}
            </svg>{" "}
            Overview
          </NavLink>

          <NavLink
            to="/upload"
            className={({ isActive }) => `navItem ${isActive ? "active" : ""}`}
          >
            <svg
              className="navIcon"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {" "}
              <path
                d="M12 2L12 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />{" "}
              <path
                d="M8 6L12 2L16 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />{" "}
              <path
                d="M5 13L5 19C5 19.5523 5.44772 20 6 20L18 20C18.5523 20 19 19.5523 19 19L19 13"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />{" "}
            </svg>{" "}
            Upload
          </NavLink>
        </nav>
      </aside>
    </>
  );
}
