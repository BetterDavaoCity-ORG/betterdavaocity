import { isNestedCategory } from '../data/yamlLoader';

const started = new Set<string>();

/**
 * Starts downloading a service guide's code and content before its link is
 * clicked. On phones, touchstart comes about 100ms or more before the click,
 * which is a head start on a slow connection. Both imports are cached, so
 * the page uses the same downloads when it opens.
 */
export function preloadGuide(href: string) {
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
  return { onPointerEnter: preload, onTouchStart: preload, onFocus: preload };
}
