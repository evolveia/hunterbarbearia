import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

const rawAppUrl = (process.env.APP_URL || '').trim();
const isPreviewHost = /^https?:\/\/ais-(dev|pre)-/i.test(rawAppUrl);

const siteOrigin = (
  process.env.VITE_SITE_URL ||
  (!isPreviewHost ? rawAppUrl : '') ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : '') ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '')
).replace(/\/$/, '');

function absoluteOgImagePlugin() {
  return {
    name: 'absolute-og-image',
    transformIndexHtml(html: string) {
      if (!siteOrigin) return html;
      return html
        .replace(
          /content="\/images\/og-hunter\.jpg"/g,
          `content="${siteOrigin}/images/og-hunter.jpg"`
        )
        .replace(
          /href="\/images\/og-hunter\.jpg"/g,
          `href="${siteOrigin}/images/og-hunter.jpg"`
        )
        .replace(
          /"image": "\/images\/og-hunter\.jpg"/g,
          `"image": "${siteOrigin}/images/og-hunter.jpg"`
        );
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    absoluteOgImagePlugin(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'favicon.ico',
        'favicon-32x32.png',
        'favicon-48x48.png',
        'apple-touch-icon.png',
        'pwa-192x192.png',
        'pwa-512x512.png',
        'pwa-maskable-512x512.png',
        'images/logo-hunter.png',
        'images/icon-hunter.png',
        'images/banner-hunter.jpg',
        'images/og-hunter.jpg',
      ],
      manifest: {
        id: '/',
        name: 'Hunter - Barbearia Premium',
        short_name: 'Hunter',
        description:
          'Barbearia Premium com atendimento inteligente, inclusão neurodivergente (TEA), franquia, diagnóstico capilar por IA, clube de assinatura de produtos Hunter.',
        theme_color: '#0A0A0A',
        background_color: '#0A0A0A',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        lang: 'pt-BR',
        icons: [
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/pwa-maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,jpg,svg,woff,woff2}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        navigateFallbackDenylist: [/^\/api\//],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'gstatic-fonts-cache',
              expiration: {
                maxEntries: 10,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
});
