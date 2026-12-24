import { baseUrl } from '../lib/site';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/s/', '/reset'] },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
