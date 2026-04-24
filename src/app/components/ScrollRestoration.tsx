import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';

export function ScrollRestoration() {
  const location = useLocation();
  const prevPathnameRef = useRef(location.pathname);

  useEffect(() => {
    // Only scroll to top if the pathname actually changed
    // This prevents scroll reset on re-renders of the same page
    if (prevPathnameRef.current !== location.pathname) {
      window.scrollTo(0, 0);
      prevPathnameRef.current = location.pathname;
    }
  }, [location.pathname]);

  return null;
}
