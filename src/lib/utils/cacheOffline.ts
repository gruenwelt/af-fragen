import { dev } from '$app/env';

// Workbox handles CACHE_URLS even on the first visit, before the worker controls the page.
export function cacheOffline(urlsToCache: string[]) {
	if (dev || !navigator.serviceWorker) return;
	void navigator.serviceWorker.ready.then(({ active }) => {
		active?.postMessage({ type: 'CACHE_URLS', payload: { urlsToCache } });
	}).catch(() => {});
}
