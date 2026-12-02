import { Outlet } from "react-router";
import Nav from "./Nav.jsx";

export default function Layout() {
  return (
    <div className="page">
      <Nav />
      <main>
        {/* Outlet is the slot where the current page appears */}
        <Outlet />
      </main>
    </div>
  );
}