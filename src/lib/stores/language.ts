import { writable } from 'svelte/store';

export const english = writable(false);

export const translations = writable<Record<string, string[]>>({});
english.subscribe((enabled) => {
	if (enabled)
		void import('$lib/data/questions-en.json').then((data) => translations.set(data.default));
});
