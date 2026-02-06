import { Outlet } from "react-router-dom";
import { useState } from "react";
import Sidebar from "../components/Sidebar";

export default function Layout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="appShell">
      <Sidebar open={open} setOpen={setOpen} />

      <main className="mainContent">
        <Outlet />
      </main>
    </div>
  );
}
