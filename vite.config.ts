import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');

  return {
    base: env.VITE_BASE_PATH || './',
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['favicon.ico', 'pwa-256.png'],
        manifest: {
          name: 'Ma Sói — Werewolf',
          short_name: 'Ma Sói',
          description:
            'Chia bài Ma Sói Werewolf trực tiếp trên điện thoại.',
          theme_color: '#0D1014',
          background_color: '#000000',
          display: 'standalone',
          orientation: 'portrait',
          start_url: './',
          scope: './',
          lang: 'vi',
          icons: [
            {
              src: 'pwa-256.png',
              sizes: '256x256',
              type: 'image/png',
              purpose: 'any maskable',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,svg,png,jpg,jpeg,webp,woff,woff2}'],
          maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
        },
      }),
    ],
  };
});
