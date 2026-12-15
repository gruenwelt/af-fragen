import { derived, writable } from 'svelte/store';
import { cacheOffline } from '$lib/utils/cacheOffline';
import messages from '$lib/data/messages.json';

export const languages = [
	{ code: 'de', name: 'Deutsch' },
	{ code: 'en', name: 'English' },
	...([
		{ code: 'es', name: 'Español' },
		{ code: 'fr', name: 'Français' },
		{ code: 'it', name: 'Italiano' },
		{ code: 'pl', name: 'Polski' },
		{ code: 'ro', name: 'Română' },
		{ code: 'tr', name: 'Türkçe' },
		{ code: 'ru', name: 'Русский' },
		{ code: 'uk', name: 'Українська' },
		{ code: 'ar', name: 'العربية' },
		{ code: 'zh', name: '简体中文' }
	] as const).slice().sort((a, b) => a.name.localeCompare(b.name, 'de'))
] as const;

type Language = (typeof languages)[number]['code'];
export function isLanguage(value: string | null): value is Language {
	return languages.some(({ code }) => code === value);
}

export const language = writable<Language>('de');
export const t = derived(language, (code) => {
	const labels: Record<string, string> = code === 'de' || code === 'en' ? {} : messages[code];
	return (key: string, german = key) => code === 'de' ? german : labels[key] ?? key;
});

// Keep the original German available while loading and ignore late responses after a switch.
function dictionary<T>(files: Record<string, string>, prefix: string) {
	return derived<typeof language, Record<string, T>>(language, (code, set) => {
		let active = true;
		set({});
		if (code !== 'de') {
			const url = files[`../data/${prefix}-${code}.json`];
			const firstVisit = !navigator.serviceWorker?.controller;
			fetch(url).then(response => {
				if (!response.ok) throw new Error(response.statusText);
				if (firstVisit) cacheOffline([url]);
				return response.json();
			})
				.then((data) => { if (active) set(data); })
				.catch(() => { if (active) language.set('de'); });
		}
		return () => { active = false; };
	}, {});
}

export const translations = dictionary<string[]>(
	import.meta.glob<string>('../data/questions-*.json', { query: '?url&no-inline', eager: true, import: 'default' }), 'questions'
);
export const topics = dictionary<string>(
	import.meta.glob<string>('../data/topics-*.json', { query: '?url&no-inline', eager: true, import: 'default' }), 'topics'
);
