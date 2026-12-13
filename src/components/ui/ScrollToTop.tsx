import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * On every page change: back to the top, and keyboard and screen-reader
 * focus moves to <main>, so the new page is read from its start instead of
 * from a link that no longer exists. The first load is left alone.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();
  // Compare against the previous pathname rather than a boolean flag, so
  // React StrictMode's double-invocation in dev never focuses <main> on first load.
  const prevPathname = useRef(pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (prevPathname.current === pathname) return;
    prevPathname.current = pathname;
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname]);

  return null;
}
