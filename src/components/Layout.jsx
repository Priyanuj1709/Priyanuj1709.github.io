import { Outlet } from "react-router";
import Nav from "./Nav.jsx";
import ScrollToTop from "./ScrollToTop.jsx";

export default function Layout() {
  return (
    <div className="page">
      <ScrollToTop />
      <Nav />
      <main>
        <Outlet />
      </main>
    </div>
  );
}