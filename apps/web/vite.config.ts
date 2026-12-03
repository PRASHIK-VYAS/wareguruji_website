import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@wareguruji/shared': path.resolve(__dirname, '../../packages/shared/src/index.ts'),
      '@wareguruji/api-client': path.resolve(__dirname, '../../packages/api-client/src/index.ts'),
      'next/image': path.resolve(__dirname, 'src/shims/next-image.tsx'),
      'next/link': path.resolve(__dirname, 'src/shims/next-link.tsx'),
      'next/navigation': path.resolve(__dirname, 'src/shims/next-navigation.ts'),
      'next/font/google': path.resolve(__dirname, 'src/shims/next-font.ts'),
      'next-intl/server': path.resolve(__dirname, 'src/shims/next-intl-server.ts'),
      'next-intl': path.resolve(__dirname, 'src/shims/next-intl.tsx'),
    },
  },
  server: { port: 3000, host: true },
});
