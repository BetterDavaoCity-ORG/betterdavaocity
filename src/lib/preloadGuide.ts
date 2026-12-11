import { isNestedCategory } from '../data/yamlLoader';

const started = new Set<string>();

interface NavigatorWithConnection extends Navigator {
  connection?: { saveData?: boolean };
}

/**
 * Starts downloading a service guide's code and content before its link is
 * clicked. Both imports are cached, so the page uses the same downloads when
 * it opens. Skips preloading when the resident has Save-Data enabled.
 */
export function preloadGuide(href: string) {
  if ((navigator as NavigatorWithConnection).connection?.saveData) return;
  const match = href.match(/^\/services\/([^/?#]+)\/([^/?#]+)$/);
  if (!match || started.has(href)) return;
  const [, category, slug] = match;
  // A nested category is a listing, not a Markdown guide
  if (isNestedCategory(slug)) return;
  started.add(href);
  Promise.all([
    import('../pages/Document'),
    import('./markdownLoader').then(loader =>
      loader.loadMarkdownContent(slug, category, 'service')
    ),
  ]).catch(() => {
    // Allow another attempt on later hover/focus if the network dropped.
    started.delete(href);
  });
}

/** Props that preload a guide link on hover, touch or keyboard focus. */
export function preloadGuideProps(href: string) {
  const preload = () => preloadGuide(href);
  return { onPointerEnter: preload, onFocus: preload };
}
