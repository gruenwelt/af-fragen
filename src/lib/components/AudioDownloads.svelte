<script module lang="ts">
	import { writable } from 'svelte/store';
	type Choice = { id: string; voice: 'en' | 'de'; english: boolean };
	export const downloadMenu = writable<Choice | null>(null);
	type Track = { path: string; size: number };
	type Pack = { file: string; tracks: Track[] };
</script>

<script lang="ts">
	import { audioCache } from '$lib/utils/studyAudio';
	import { onDestroy } from 'svelte';
	let dialog: HTMLDialogElement;
	let choice: Choice;
	let running = false;
	let status = '';
	let controller: AbortController | undefined;
	const origin = 'https://audio.funkfragen.de/';
	$: if ($downloadMenu && dialog) {
		if (!running) {
			choice = $downloadMenu;
			status = '';
		}
		dialog.showModal();
		downloadMenu.set(null);
	}
	onDestroy(() => controller?.abort());

	async function save(all: boolean) {
		const { id, voice, english } = choice;
		running = true;
		controller = new AbortController();
		const { signal } = controller;
		status = english ? 'Preparing…' : 'Wird vorbereitet…';
		try {
			if (!navigator.serviceWorker || !window.caches) {
				status = english ? 'Reload once online to enable offline audio.' : 'Bitte online neu laden, um Offline-Audio zu aktivieren.';
				return;
			}
			const cache = await caches.open(audioCache);
			const single = `study/${voice}/${id}-${voice}.mp3`;
			if (!all && await cache.match(origin + single)) {
				status = english ? 'Already saved offline.' : 'Bereits offline verfügbar.';
				return;
			}
			const response = await fetch('/offline-audio/' + voice + '.json', { signal });
			if (!response.ok) throw new Error();
			const packs: Pack[] = await response.json();
			const existing = new Set((await cache.keys()).map(key => key.url));
			const total = all ? packs.reduce((n, pack) => n + pack.tracks.length, 0) : 1;
			let saved = 0;
			for (const { file, tracks } of packs) {
				let data: Blob | undefined;
				let offset = 0;
				for (const { path, size } of tracks) {
					const start = offset;
					offset += size;
					if (!all && path !== single) continue;
					signal.throwIfAborted();
					if (!existing.has(origin + path)) {
						if (!data) {
							const r = await fetch('/offline-audio/' + file, { signal, cache: 'no-store' });
							if (!r.ok) throw new Error();
							data = await r.blob();
							if (data.size !== tracks.reduce((n, t) => n + t.size, 0)) throw new Error();
						}
						await cache.put(origin + path, new Response(data.slice(start, offset), {
							headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': String(size), 'Accept-Ranges': 'bytes' }
						}));
					}
					status = ++saved + ' / ' + total;
				}
			}
			if (!total || saved !== total) throw new Error();
			status = english ? 'Saved for offline listening.' : 'Offline verfügbar.';
		} catch {
			status = signal.aborted ? '' : english ? 'Check your connection and free space, then retry.' : 'Internetverbindung und Speicherplatz prüfen und erneut versuchen.';
		} finally {
			running = false;
		}
	}
</script>

<dialog bind:this={dialog} class="audio-downloads m-auto w-80 max-w-[94vw] rounded-2xl bg-white p-5 text-inherit shadow-lg backdrop:bg-black/40" aria-labelledby="download-heading">
	{#if choice}
		<h2 id="download-heading" class="mb-3 font-semibold">{choice.english ? 'Listen offline' : 'Offline hören'} · {choice.voice.toUpperCase()}</h2>
		{#if !running}
			<button on:click={() => save(false)}>↓ {choice.english ? 'Download track' : 'Aufnahme speichern'} · {choice.id}</button>
			<button on:click={() => save(true)}>↓ {choice.english ? 'Download all tracks' : 'Alle Aufnahmen speichern'} · ~95 MB</button>
		{:else}
			<button on:click={() => controller?.abort()}>{choice.english ? 'Cancel' : 'Abbrechen'}</button>
		{/if}
		<p role="status">{status}</p>
		<button on:click={() => dialog.close()}>{choice.english ? 'Close' : 'Schließen'}</button>
	{/if}
</dialog>

<style>
	button { display: block; width: 100%; padding: 0.8rem 0; text-align: left; }
	button:last-child { width: fit-content; margin-inline: auto; padding-inline: 0.75rem; color: var(--color-theme-1); text-align: center; }
</style>
