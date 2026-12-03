import { useEffect, useRef } from "react";
import { useLocation } from "react-router";

// Tells GoatCounter about each page change inside the site.
// The very first page is already counted by the script in index.html,
// so we skip it here to avoid counting it twice.
export default function PageViewTracker() {
  const { pathname } = useLocation();
  const isFirstPage = useRef(true);

  useEffect(() => {
    if (isFirstPage.current) {
      isFirstPage.current = false;
      return;
    }

    // Only count on the real site, never while you're testing on localhost
    if (window.location.hostname !== "priyanuj1709.github.io") return;

    // The script might still be loading; if so, just skip this one
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: pathname });
    }
  }, [pathname]);

  return null;
}