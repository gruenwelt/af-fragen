<script module lang="ts">
	// The uploader sends AK201 last in each language. Share one readiness
	// check across the catalogue, and retry on the next visit after a miss.
	const checks = new Map<string, Promise<boolean>>();
	function ready(lang: string) {
		const previous = checks.get(lang);
		if (previous) return previous;
		const check = new Promise<boolean>((resolve) => {
			const probe = new Audio();
			probe.preload = 'metadata';
			const finish = (ok: boolean) => {
				clearTimeout(timer);
				probe.onloadedmetadata = probe.onerror = null;
				probe.removeAttribute('src');
				probe.load();
				if (!ok) checks.delete(lang);
				resolve(ok);
			};
			const timer = setTimeout(() => finish(false), 12000);
			probe.onloadedmetadata = () => finish(true);
			probe.onerror = () => finish(false);
			probe.src = `https://audio.funkfragen.de/study/${lang}/AK201-${lang}.mp3`;
		});
		checks.set(lang, check);
		return check;
	}

	let playing: HTMLAudioElement | undefined;
</script>

<script lang="ts">
	import { onDestroy, onMount } from 'svelte';

	export let id: string;
	export let lang: 'de' | 'en';
	let player: HTMLAudioElement | undefined;
	let available = false;
	onMount(() => {
		void ready(lang).then(ok => available = ok);
	});
	let nearby = false;
	let active = false;
	let failed = false;

	// Limit native media players on long catalog pages, keeping playback alive offscreen.
	function observe(node: HTMLElement) {
		if (!('IntersectionObserver' in window)) {
			nearby = true;
			return;
		}
		const observer = new IntersectionObserver(([entry]) => {
			nearby = entry.isIntersecting;
		}, { rootMargin: '400px' });
		observer.observe(node);
		return { destroy: () => observer.disconnect() };
	}

	function start() {
		if (playing !== player) playing?.pause();
		playing = player;
		active = true;
	}

	function stop() {
		active = false;
		if (playing === player) playing = undefined;
	}

	onDestroy(() => {
		player?.pause();
		stop();
	});
</script>

{#if available}
<div use:observe {lang} class="mx-auto mt-3 flex h-[54px] w-full max-w-sm items-center justify-center">
	{#if failed}
		<button type="button" class="text-sm underline" on:click={() => failed = false}>
			{lang === 'de' ? 'Audio nicht verfügbar. Erneut versuchen' : 'Audio unavailable. Try again'}
		</button>
	{:else if nearby || active}
		<audio
			bind:this={player}
			src={`https://audio.funkfragen.de/study/${lang}/${id}-${lang}.mp3`}
			controls
			preload="none"
			class="w-full"
			aria-label={lang === 'de' ? 'Frage und richtige Antwort anhören' : 'Listen to the question and correct answer'}
			on:play={start}
			on:pause={stop}
			on:error={() => { stop(); failed = true; }}
		></audio>
	{/if}
</div>
{/if}
