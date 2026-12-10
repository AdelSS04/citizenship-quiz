import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { SiteFooter } from './SiteFooter';
import { SiteNav } from './SiteNav';

/** Shared frame of every page: navigation, page content, footer. */
export function AppLayout() {
  const { pathname, hash } = useLocation();

  // A new page starts at the top, unless the link targets a section (#id).
  useEffect(() => {
    if (hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <a className="visually-hidden" href="#contenu">
        Aller au contenu
      </a>
      <SiteNav />
      <div id="contenu">
        <Outlet />
      </div>
      <SiteFooter />
    </>
  );
}
