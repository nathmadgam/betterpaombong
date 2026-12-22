import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';

/**
 * Starts every new page at the top, or at the section named in the address,
 * such as /about#contact. Pages that load their text later, such as those from
 * content/, jump to the section themselves once it is on screen.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const lastPathname = useRef<string | null>(null);

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) {
      target.scrollIntoView();
    } else if (lastPathname.current !== pathname) {
      window.scrollTo(0, 0);
    }
    lastPathname.current = pathname;
  }, [pathname, hash]);

  return null;
}
