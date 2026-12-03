const viteEnv = (import.meta as ImportMeta & { env?: Record<string, string> }).env || {};

export const env = {
  apiUrl: viteEnv.VITE_API_URL || 'http://localhost:4000/api/v1',
  apiMode: (viteEnv.VITE_API_MODE || 'live') as 'live' | 'mock',
  siteUrl: viteEnv.VITE_SITE_URL || 'http://localhost:3000',
  gaId: viteEnv.VITE_GA_MEASUREMENT_ID || '',
};
