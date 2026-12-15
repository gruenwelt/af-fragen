<script module lang="ts">
	let playing: HTMLAudioElement | undefined;
</script>

<script lang="ts">
	import type { Writable } from 'svelte/store';
	import { onDestroy, getContext, tick } from 'svelte';

	export let id: string;
	export let lang: 'de' | 'en';
	let player: HTMLAudioElement | undefined;
	const book = getContext<{voice: Writable<'de' | 'en'>; start(id:string):void; stop():void}>('audiobook');
	const { voice } = book;
	async function changeVoice(code: 'en' | 'de') {
		if ($voice === code) return;
		const resume = playing;
		$voice = code;
		await tick();
		if (resume?.isConnected) void resume.play().catch(() => {});
	}
	$: if ($voice) failed = false;

	function listen() {
		playing?.pause();
		book.start(id);
	}
	$: label = lang === 'de' ? 'Ab hier fortlaufend anhören' : 'Listen continuously from here';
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
		book.stop();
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

<div use:observe {lang} class="mx-auto mt-3 flex h-[54px] w-full max-w-md items-center justify-center">
	{#if failed}
		<button type="button" class="text-sm underline" on:click={() => failed = false}>
			{lang === 'de' ? 'Audio nicht verfügbar. Erneut versuchen' : 'Audio unavailable. Try again'}
		</button>
	{:else if nearby || active}
		<audio
			bind:this={player}
			src={`https://audio.funkfragen.de/study/${$voice}/${id}-${$voice}.mp3`}
			controls
			preload="none"
			class="min-w-0 flex-1"
			aria-label={lang === 'de' ? 'Frage und richtige Antwort anhören' : 'Listen to the question and correct answer'}
			on:play={start}
			on:pause={stop}
			on:error={() => { stop(); failed = true; }}
		></audio>
	{/if}
	<button type="button" class="ml-1 grid size-11 shrink-0 place-items-center rounded-full hover:text-[var(--color-theme-1)]"
		title={label} aria-label={label} on:click={listen}>
		<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
			<path d="M3 16v-3a9 9 0 0 1 18 0v3"/>
			<rect x="3" y="13" width="5" height="8" rx="2"/>
			<rect x="16" y="13" width="5" height="8" rx="2"/>
		</svg>
	</button>
	{#if lang === 'en'}
		{#each ['en', 'de'] as code}
			<button type="button" class="reference-control ml-1 shrink-0"
				aria-label={code === 'en' ? 'English audio' : 'German audio'}
				aria-pressed={$voice === code}
				on:click={() => changeVoice(code === 'en' ? 'en' : 'de')}>{code.toUpperCase()}</button>
		{/each}
	{/if}
</div>
