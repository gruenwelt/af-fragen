import { derived, writable } from 'svelte/store';
import messages from '$lib/data/messages.json';

export const languages = [
	{ code: 'de', name: 'Deutsch' },
	{ code: 'en', name: 'English' },
	{ code: 'tr', name: 'Türkçe' },
	{ code: 'ar', name: 'العربية' },
	{ code: 'uk', name: 'Українська' },
	{ code: 'ru', name: 'Русский' },
	{ code: 'pl', name: 'Polski' }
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
function dictionary<T>(files: Record<string, () => Promise<Record<string, T>>>, prefix: string) {
	return derived<typeof language, Record<string, T>>(language, (code, set) => {
		let active = true;
		set({});
		if (code !== 'de') {
			files[`../data/${prefix}-${code}.json`]()
				.then((data) => { if (active) set(data); })
				.catch(() => { if (active) language.set('de'); });
		}
		return () => { active = false; };
	}, {});
}

export const translations = dictionary<string[]>(
	import.meta.glob<Record<string, string[]>>('../data/questions-*.json', { import: 'default' }), 'questions'
);
export const topics = dictionary<string>(
	import.meta.glob<Record<string, string>>('../data/topics-*.json', { import: 'default' }), 'topics'
);
