import { baseUrl } from '../lib/site';

export default function sitemap() {
  return ['', '/privacy', '/delete-account'].map((p) => ({ url: `${baseUrl}${p}`, lastModified: new Date() }));
}
