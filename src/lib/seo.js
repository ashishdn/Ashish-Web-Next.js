import { siteConfig } from '@/data/site';

/** `image` is optional: { url, alt } of a 1200×630 image. Defaults to the site's Open Graph image. */
export function pageMetadata({ title, description, path, image }) {
  const ogImage = image?.url
    ? { url: image.url, width: 1200, height: 630, alt: image.alt || title }
    : { url: '/opengraph-image', width: 1200, height: 630, alt: `${siteConfig.name} - Web Development` };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: siteConfig.brand,
      title,
      description,
      url: new URL(path, siteConfig.url).href,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage.url],
    },
  };
}
