import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/lib/i18n/request.ts');

const nextConfig: NextConfig = {
  output: 'export',
  distDir: 'dist',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  transpilePackages: ['@wareguruji/shared', '@wareguruji/api-client', '@wareguruji/i18n'],
};

export default withNextIntl(nextConfig);
