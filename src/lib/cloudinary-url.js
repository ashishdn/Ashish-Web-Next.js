// Safe for client and server: builds Cloudinary delivery URLs, no secrets involved.

/**
 * Inserts a transformation into a Cloudinary upload URL, e.g.
 * .../image/upload/v123/a.jpg -> .../image/upload/f_auto,q_auto,w_800/v123/a.jpg
 * Non-Cloudinary URLs are returned unchanged.
 */
export function cloudinaryImage(url, transformation) {
  if (!url || !transformation) return url || '';
  const marker = '/image/upload/';
  const index = url.indexOf(marker);
  if (index === -1 || !url.includes('res.cloudinary.com')) return url;
  const start = index + marker.length;
  return `${url.slice(0, start)}${transformation}/${url.slice(start)}`;
}

/** srcSet for responsive images; `base` is the transformation without the width. */
export function cloudinarySrcSet(url, base, widths) {
  return widths.map((width) => `${cloudinaryImage(url, `${base},w_${width}`)} ${width}w`).join(', ');
}

// Website screenshots: crop from the top so the header and hero stay visible.
export const CARD_IMAGE = 'f_auto,q_auto,c_fill,g_north,ar_16:10';
export const DETAIL_IMAGE = 'f_auto,q_auto,c_limit';
export const OG_IMAGE = 'f_jpg,q_auto,c_fill,g_north,w_1200,h_630';
