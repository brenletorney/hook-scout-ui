// lib/config.ts — Environment configuration check

export function isBackendConfigured(): boolean {
  // Scraping uses the local /api/scrape route (token checked server-side).
  // Always return true so the dashboard calls scrapeVideos() directly.
  return true;
}
