import { useEffect } from "react";
import { useLocation } from "react-router";

// Scrolls to the top whenever the page address changes
export default function ScrollToTop() {
  const { pathname } = useLocation(); // the current address, e.g. "/projects"

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]); // re-run this whenever pathname changes

  return null; // draws nothing on screen
}