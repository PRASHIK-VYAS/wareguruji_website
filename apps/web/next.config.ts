import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/lib/i18n/request.ts');

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'wareguruji.com' },
      { protocol: 'https', hostname: '**.wareguruji.com' },
      { protocol: 'http', hostname: 'localhost' },
    ],
  },
  transpilePackages: ['@wareguruji/shared', '@wareguruji/api-client', '@wareguruji/i18n'],
};

export default withNextIntl(nextConfig);
