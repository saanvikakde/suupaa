import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		react(),
		VitePWA({
			registerType: 'autoUpdate',
			includeAssets: ['icons/icon-192x192.png', 'icons/icon-512x512.png'],
			workbox: {
				navigateFallbackDenylist: [/^\/api\//],
			},
			manifest: {
				name: 'Suupaa',
				short_name: 'Suupaa',
				description: 'Minimalist, earthy kitchen inventory',
				theme_color: '#FAF8F3',
				background_color: '#FAF8F3',
				display: 'standalone',
				start_url: '/',
				icons: [
					{ src: 'icons/icon-192x192.png', sizes: '192x192', type: 'image/png' },
					{ src: 'icons/icon-512x512.png', sizes: '512x512', type: 'image/png' },
				],
			},
		}),
	],
})
