import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// index.html's own title, read before any page changes it
const STATIC_TITLE = document.title;

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  siteName?: string;
}

export default function SEO({
  title,
  description,
  keywords,
  image,
  url,
  type = 'website',
  siteName = import.meta.env.VITE_WEBSITE_URL || 'Local Government Website',
}: SEOProps) {
  const { pathname } = useLocation();
  const defaultTitle = `${siteName} - Official Government Website`;
  const defaultDescription =
    import.meta.env.VITE_SITE_DESCRIPTION ||
    `Official website of ${siteName}. Access government services, information, and resources.`;
  const defaultKeywords =
    import.meta.env.VITE_SITE_KEYWORDS ||
    'government, local government, services, public services, civic services';

  const fullTitle = title ? `${title} | ${siteName}` : defaultTitle;
  const fullDescription = description || defaultDescription;
  const fullKeywords = keywords || defaultKeywords;
  // Canonical links and link previews need absolute https URLs, so paths are
  // resolved against the site's own address. VITE_WEBSITE_URL may be a bare
  // domain ("BetterDavaoCity.org"); without it, the current origin is used.
  const siteHost = (import.meta.env.VITE_WEBSITE_URL || '')
    .replace(/^https?:\/\//, '')
    .replace(/\/$/, '')
    .toLowerCase();
  const siteOrigin = siteHost ? `https://${siteHost}` : window.location.origin;
  const absolute = (path: string) =>
    path.startsWith('/') ? `${siteOrigin}${path}` : path;
  const fullUrl = absolute(url || pathname);
  const fullImage = absolute(
    image ||
      import.meta.env.VITE_OG_IMAGE_URL ||
      '/link-preview-og-1200x630.png'
  );
  const twitterHandle = import.meta.env.VITE_TWITTER_HANDLE || '';

  // document.title reads the first <title>, which is index.html's static one
  // (kept for crawlers that don't run scripts), so set it directly rather
  // than render a second <title>.
  // A page without <SEO> gets index.html's title back.
  useEffect(() => {
    document.title = fullTitle;
    return () => {
      document.title = STATIC_TITLE;
    };
  }, [fullTitle]);

  // React 19 moves these tags into <head> and removes them when the page
  // unmounts, so no head-manager library is needed.
  return (
    <>
      <meta name="description" content={fullDescription} />
      <meta name="keywords" content={fullKeywords} />
      <meta name="author" content={siteName} />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDescription} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content="en_US" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={fullUrl} />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={fullDescription} />
      <meta property="twitter:image" content={fullImage} />
      {twitterHandle && (
        <meta property="twitter:site" content={twitterHandle} />
      )}

      {/* Canonical URL. Viewport, charset, theme colour and icons are set
          once in index.html. */}
      <link rel="canonical" href={fullUrl} />
    </>
  );
}
