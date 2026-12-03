import { Outlet } from "react-router";
import Nav from "./Nav.jsx";
import ScrollToTop from "./ScrollToTop.jsx";
import PageViewTracker from "./PageViewTracker.jsx";

export default function Layout() {
  return (
    <div className="page">
      <ScrollToTop />
      <PageViewTracker />
      <Nav />
      <main>
        <Outlet />
      </main>
    </div>
  );
}