// Single place to tweak site identity. The publisher overrides SITE_URL via env
// at build time when a production domain is assigned.
export const SITE_URL = (process.env.SITE_URL || 'https://f1-news.example.com').replace(/\/$/, '');
export const SITE_NAME = 'F1 News';
export const SITE_DESCRIPTION = 'Formula 1 news, aggregated and fact-checked.';
export const SITE_LOCALE = 'en_US';
