import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';

/** Search results show about 160 characters, so cut there at a whole word. */
function shorten(text: string, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,.;:]+$/, '')}…`;
}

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
  siteName = import.meta.env.VITE_SITE_NAME ||
    import.meta.env.VITE_GOVERNMENT_NAME ||
    'Local Government Website',
}: SEOProps) {
  // This is a community-run portal, so the fallbacks must not call it official
  const defaultTitle =
    import.meta.env.VITE_SITE_TITLE || `${siteName} - Community-run Portal`;
  const defaultDescription =
    import.meta.env.VITE_SITE_DESCRIPTION ||
    `Community-run portal for ${siteName}. Find local government services, information, and resources.`;
  const defaultKeywords =
    import.meta.env.VITE_SITE_KEYWORDS ||
    'government, local government, services, public services, civic services';

  const fullTitle = !title
    ? defaultTitle
    : title.includes(siteName)
      ? title
      : `${title} | ${siteName}`;
  const fullDescription = shorten(description || defaultDescription);
  const fullKeywords = keywords || defaultKeywords;
  // Each page names its own address, so search engines do not fold every
  // page into the home page
  const siteUrl = (import.meta.env.VITE_WEBSITE_URL || '').replace(/\/$/, '');
  const path =
    typeof window === 'undefined'
      ? '/'
      : window.location.pathname.replace(/\/+$/, '') || '/';
  const fullUrl = url || `${siteUrl}${path === '/' ? '/' : path}`;
  const fullImage =
    image || import.meta.env.VITE_OG_IMAGE_URL || `${siteUrl}/og-image.png`;
  const twitterHandle = import.meta.env.VITE_TWITTER_HANDLE || '';

  // The HTML file carries its own copy of these tags for link previews, which
  // do not run the app. Drop that copy so the page has one of each.
  useEffect(() => {
    document.head
      .querySelectorAll('[data-static]')
      .forEach(element => element.remove());
  }, []);

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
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

      {/* Additional Meta Tags */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
      <meta name="theme-color" content="#0066eb" />

      {/* Canonical URL */}
      <link rel="canonical" href={fullUrl} />

      {/* Favicon */}
      <link
        rel="icon"
        type="image/x-icon"
        href={`${import.meta.env.BASE_URL}favicon.ico`}
      />
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href={`${import.meta.env.BASE_URL}apple-touch-icon.png`}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href={`${import.meta.env.BASE_URL}favicon-32x32.png`}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href={`${import.meta.env.BASE_URL}favicon-16x16.png`}
      />

      {/* Preconnect to external domains */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
    </Helmet>
  );
}
