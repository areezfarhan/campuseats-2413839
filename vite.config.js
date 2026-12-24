import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// Lab 10: Workbox writes dist/sw.js and the manifest from this config.
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt', // a new version waits for the user's Reload (B4)
      manifest: {
        name: 'CampusEats: Mahallah Food Pre-order',
        short_name: 'CampusEats',
        description: 'Pre-order food from IIUM mahallah cafeterias.',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        theme_color: '#00685e',
        background_color: '#f7f8fa',
        icons: [
          { src: '/icons/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          // TODO 1: the maskable icon
          {
            src: '/icons/maskable-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
        shortcuts: [
          { name: 'My orders', short_name: 'Orders', url: '/orders' },
          // your Week 9 personal shortcut, now in the config
          { name: 'Recently viewed', short_name: 'Recent', url: '/' },
        ],
      },
      workbox: {
        // Precache every built file, including the lazy pages (Dashboard, Admin).
        globPatterns: ['**/*.{js,css,html,svg,png,webmanifest}'],
        // B2: any page URL (/vendor/abc, /orders) opens offline from index.html...
        navigateFallback: '/index.html',
        // ...except /__/auth/ (Google sign-in needs the network).
        navigateFallbackDenylist: [/^\/__\//],
        // B3: runtime caching for menu photos (links to other sites).
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.destination === 'image',
            handler: 'CacheFirst',
            options: {
              cacheName: 'menu-images',
              // TODO 3: 30 days, written so a reader can check it
              expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] }, // 0 = opaque (cross-site image)
            },
          },
        ],
      },
    }),
  ],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.js'],
  },
})