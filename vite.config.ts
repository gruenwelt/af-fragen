import { codes, routes, localPath } from './src/lib/config/seoConfig';
import options from './kit-options.js';
import { VitePWA } from 'vite-plugin-pwa';
import devtoolsJson from 'vite-plugin-devtools-json';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { randomUUID } from 'node:crypto';

const revision = randomUUID();

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit(options),
		devtoolsJson(),
		VitePWA({
			outDir: '.svelte-kit/output/client',
			registerType: 'autoUpdate',
			workbox: {
				maximumFileSizeToCacheInBytes: 3145728,
				globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,json,txt}'],
				globIgnores: ['**/assets/questions-*.json', '**/assets/topics-*.json', '**/node_modules/**', 'sw.js', 'workbox-*.js'],
				navigateFallback: '/offline.html',
				// SvelteKit emits route HTML after Workbox scans the assets.
				additionalManifestEntries: codes.flatMap(code =>
					routes.map(route => ({ url: localPath(code, route), revision }))
				),
				ignoreURLParametersMatching: [/^utm_/, /^fbclid$/, /^exam$/, /^class$/],
				runtimeCaching: [
					{
						urlPattern: ({ sameOrigin, url }) => sameOrigin &&
							/^\/_app\/immutable\/assets\/(questions|topics)-.*\.json$/.test(url.pathname),
						handler: 'CacheFirst',
						options: { cacheName: 'translations', expiration: { maxEntries: 44 } }
					},
					{
						urlPattern: ({ sameOrigin, url }) => sameOrigin &&
							/^\/pdf-images\/[^/]+\/page-\d+\.(jpg|webp)$/.test(url.pathname),
						handler: 'CacheFirst',
						options: { cacheName: 'reference-pages' }
					},
					{
						urlPattern: ({ sameOrigin, request }) => sameOrigin && request.destination === 'image',
						handler: 'CacheFirst',
						options: {
							cacheName: 'assets-cache',
							expiration: {
								maxEntries: 100,
								maxAgeSeconds: 604800 // 1 week
							}
						}
					}
				]
			},
			manifest: {
				name: 'Funkfragen.de',
				short_name: 'Funkfragen',
				description: 'Trainiere mit Fragen zur deutschen Amateurfunkprüfung (N, E, A, B, V).',
				id: '/',
				lang: 'de',
				orientation: 'portrait',
				theme_color: '#0f172a',
				background_color: '#ffffff',
				display: 'standalone',
				scope: '/',
				start_url: '/',
				icons: [
					{
						src: 'pwa-192x192.png',
						sizes: '192x192',
						type: 'image/png'
					},
					{
						src: 'pwa-512x512.png',
						sizes: '512x512',
						type: 'image/png'
					},
					{
						src: 'pwa-512x512.png',
						sizes: '512x512',
						type: 'image/png',
						purpose: 'any maskable'
					}
				],
				screenshots: [
					{
						src: 'screenshots/home-mobile.jpg',
						sizes: '1170x2532',
						type: 'image/jpeg',
						form_factor: 'narrow'
					},
					{
						src: 'screenshots/home-desktop.jpg',
						sizes: '2560x1444',
						type: 'image/jpeg',
						form_factor: 'wide'
					}
				]
			}
		})
	]
});
