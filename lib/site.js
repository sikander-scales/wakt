// Public base URL of the website (used for link previews and the sitemap)
export const baseUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.SITE_URL || 'http://localhost:3000';
