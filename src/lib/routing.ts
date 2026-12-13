import { page as current } from '$app/state';
import { resolve } from '$app/paths';
import { toStore, type Readable } from 'svelte/store';

// Read page state on subscription so prerendering uses the current page context.
export const page: Readable<Pick<typeof current, 'url' | 'data'>> = {
	subscribe(run, invalidate) {
		return toStore(() => ({ url: current.url, data: current.data })).subscribe(run, invalidate);
	}
};

export const base = resolve('/').replace(/\/$/, '');
