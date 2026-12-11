import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * On every page change: back to the top, and keyboard and screen-reader
 * focus moves to <main>, so the new page is read from its start instead of
 * from a link that no longer exists. The first load is left alone.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();
  const firstRender = useRef(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname]);

  return null;
}
