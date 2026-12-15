<script module lang="ts">
	let playing: HTMLAudioElement | undefined;

	// Share one observer per list. Native media controls are expensive to
	// construct and remove during momentum scrolling.
	const lists = new WeakMap<Element, ReturnType<typeof watchList>>();
	function watchList(root: Element) {
		const listeners = new Map<Element, (visible: boolean) => void>();
		const pending = new Map<Element, boolean>();
		let timer: ReturnType<typeof setTimeout> | undefined;
		function flush() {
			timer = undefined;
			for (const [node, visible] of pending) listeners.get(node)?.(visible);
			pending.clear();
		}
		function onScroll() {
			clearTimeout(timer);
			timer = setTimeout(flush, 120);
		}
		const observer = new IntersectionObserver(entries => {
			for (const entry of entries) pending.set(entry.target, entry.isIntersecting);
			if (timer === undefined) flush();
		}, { root, rootMargin: '1200px 0px' });
		root.addEventListener('scroll', onScroll, { passive: true });
		return (node: Element, update: (visible: boolean) => void) => {
			listeners.set(node, update);
			observer.observe(node);
			return { destroy() {
				observer.unobserve(node);
				listeners.delete(node);
				pending.delete(node);
				if (!listeners.size) {
					clearTimeout(timer);
					root.removeEventListener('scroll', onScroll);
					observer.disconnect();
					lists.delete(root);
				}
			} };
		};
	}
</script>

<script lang="ts">
	import { playAudio, releaseAudio } from '$lib/utils/studyAudio';
	import { downloadMenu } from './AudioDownloads.svelte';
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
		if (resume?.isConnected) void playAudio(resume).catch(() => {});
	}
	$: if ($voice) failed = false;

	function listen() {
		playing?.pause();
		book.start(id);
	}
	$: label = lang === 'de' ? 'Ab hier fortlaufend anhören' : 'Listen continuously from here';
	let nearby = false;
	let active = false;
	function trackPlayer(node: HTMLAudioElement) {
		return { destroy: () => releaseAudio(node) };
	}
	function toggle() {
		if (!player) return;
		if (player.paused) void playAudio(player).catch(() => { if (player?.error) failed = true; });
		else player.pause();
	}
	let failed = false;

	// Limit native media players on long catalog pages, keeping playback alive offscreen.
	function observe(node: HTMLElement) {
		const root = node.closest('section');
		if (!root || !('IntersectionObserver' in window)) {
			nearby = true;
			return;
		}
		let subscribe = lists.get(root);
		if (!subscribe) {
			subscribe = watchList(root);
			lists.set(root, subscribe);
		}
		return subscribe(node, visible => nearby = visible);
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

<div use:observe {lang} class="mt-3 flex h-[54px] w-full items-center gap-2 text-slate-500 dark:text-slate-400">
	{#if failed}
		<button type="button" class="reference-control" aria-label={lang === 'de' ? 'Erneut versuchen' : 'Retry'} on:click={() => failed = false}>
			↻
		</button>
	{:else if nearby || active}
		<audio
			bind:this={player}
			use:trackPlayer
			src={`https://audio.funkfragen.de/study/${$voice}/${id}-${$voice}.mp3`}
			preload="none"
			class="hidden"
			aria-label={lang === 'de' ? 'Frage und richtige Antwort anhören' : 'Listen to the question and correct answer'}
			on:play={start}
			on:pause={stop}
			on:error={() => { stop(); failed = true; }}
		></audio>
	{/if}
	{#if !failed}
		<button type="button" class="reference-control" on:click={toggle} disabled={!nearby && !active}
			aria-label={active ? 'Pause' : lang === 'en' ? 'Play' : 'Abspielen'}>
			<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
				<path d={active ? 'M5 4h5v16H5zM14 4h5v16h-5z' : 'M6 3v18l15-9z'}/>
			</svg>
		</button>
	{/if}
	<button type="button" class="reference-control mr-auto"
		title={label} aria-label={label} on:click={listen}>
		<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
			<path d="M3 16v-3a9 9 0 0 1 18 0v3"/>
			<rect x="3" y="13" width="5" height="8" rx="2"/>
			<rect x="16" y="13" width="5" height="8" rx="2"/>
		</svg>
	</button>
	{#if lang === 'en'}
		{#each ['en', 'de'] as code}
			<button type="button" class="text-sm font-normal aria-pressed:text-[var(--color-theme-1)]"
				aria-label={code === 'en' ? 'English audio' : 'German audio'}
				aria-pressed={$voice === code}
				on:click={() => changeVoice(code === 'en' ? 'en' : 'de')}>{code.toUpperCase()}</button>
		{/each}
	{/if}
	<button type="button" aria-label={lang === 'en' ? 'Download options' : 'Downloadoptionen'}
		aria-haspopup="dialog" on:click={() => downloadMenu.set({ id, voice: $voice, english: lang === 'en' })}>
		<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor"
			stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
			<path d="M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4"/>
		</svg>
	</button>
</div>

<style>
	button {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		min-width: 0;
		text-decoration: none;
	}
</style>
