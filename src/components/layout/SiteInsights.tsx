import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { matchRoutes, useLocation, type RouteObject } from 'react-router-dom';

/**
 * Vercel Web Analytics and Speed Insights. On only in builds made on Vercel
 * (see __VERCEL_INSIGHTS__ in vite.config.ts): other hosts have no
 * /_vercel/* scripts to load. The footer's privacy line shows on the same
 * condition.
 */
export const INSIGHTS_ENABLED = __VERCEL_INSIGHTS__;

/**
 * What residents type into search (?q=) must not leave the browser: it can
 * hold a name or a health or welfare situation. Module scope keeps the
 * reference stable, so the scripts register it once.
 */
const dropSearchQuery = <T extends { url: string }>(event: T): T => {
  const url = new URL(event.url);
  url.searchParams.delete('q');
  return { ...event, url: url.toString() };
};

// Set by Vercel at build time for Vite projects; when present, the scripts
// load from per-project paths that ad blockers block less often.
const configString = import.meta.env.VITE_VERCEL_OBSERVABILITY_CLIENT_CONFIG;
const basePath = import.meta.env.VITE_VERCEL_OBSERVABILITY_BASEPATH;

/**
 * The route pattern for a path, in Vercel's [param] form, so every service
 * guide reports under /services/[category]/[documentSlug] rather than its
 * own path. Falls back to the path when no route matches.
 */
function routePattern(routes: RouteObject[], pathname: string): string {
  const matches = matchRoutes(routes, pathname);
  const path = matches?.[matches.length - 1]?.route.path;
  return path ? path.replace(/:(\w+)/g, '[$1]') : pathname;
}

export default function SiteInsights({ routes }: { routes: RouteObject[] }) {
  const { pathname } = useLocation();

  if (!INSIGHTS_ENABLED) return null;

  const route = routePattern(routes, pathname);
  return (
    <>
      <Analytics
        route={route}
        path={pathname}
        beforeSend={dropSearchQuery}
        configString={configString}
        basePath={basePath}
      />
      <SpeedInsights
        route={route}
        beforeSend={dropSearchQuery}
        configString={configString}
        basePath={basePath}
      />
    </>
  );
}
