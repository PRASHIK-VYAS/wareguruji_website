export const env = {
  apiUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1',
  apiMode: (process.env.NEXT_PUBLIC_API_MODE || 'live') as 'live' | 'mock',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  gaId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || '',
};
