<script lang="ts">
	import titleAudio from '$lib/data/titleAudio.json';
	import { onDestroy } from 'svelte';
	import { goto } from '$app/navigation';
	import { language, topics } from '$lib/stores/language';
	import type { Question } from '$lib/types';

	type Track = Question & { section1?: string; section2?: string; section3?: string };
	export let questions: Track[];
	export let selectedClass: string;
	export let scrollToQuestion: (id: string) => Promise<void>;

	const groups = ['V', 'B', '1', '2', '3'];
	$: tracks = groups.flatMap(group => questions.filter(q => q.topLevelClass === group));
	let index = -1;
	let audio: HTMLAudioElement;
	let paused = false;
	let failed = false;
	let speaking = false;
	let timer: ReturnType<typeof setTimeout>;
	let revision = 0;
	let expectedClass = '';
	let locale = '';
	let title = '';
	let playingTitle = false;
	let questionUrl = '';
	$: english = $language === 'en';
	$: checkNavigation(selectedClass, $language);
	function checkNavigation(group: string, languageCode: string) {
		if (index >= 0 && (locale !== languageCode || group !== expectedClass)) stop();
	}

	export function follow() {
		if (index >= 0) void scrollToQuestion(tracks[index].number);
	}

	function cancel() {
		revision++;
		clearTimeout(timer);
		if (speaking) window.speechSynthesis.cancel();
		speaking = false;
		audio?.pause();
	}

	export function stop() {
		cancel();
		index = -1;
		audio?.removeAttribute('src');
		audio?.load();
	}

	onDestroy(stop);

	export function start(id: string) {
		locale = $language;
		expectedClass = selectedClass;
		title = '';
		select(tracks.findIndex(q => q.number === id));
	}

	function play() {
		const token = revision;
		paused = failed = false;
		audio.play().catch(error => {
			if (token !== revision) return;
			if (playingTitle && error.name !== 'NotAllowedError') {
				revision++;
				playingTitle = false;
				audio.src = questionUrl;
				return announce(false);
			}
			paused = true;
			failed = error.name !== 'NotAllowedError';
		});
	}

	function select(next: number) {
		if (!tracks[next]) return stop();
		cancel();
		const token = revision;
		index = next;
		paused = failed = false;
		const q = tracks[index];
		const lang = english ? 'en' : 'de';
		playingTitle = false;
		questionUrl = `https://audio.funkfragen.de/study/${lang}/${q.number}-${lang}.mp3`;
		audio.src = questionUrl;
		const group = String(q.topLevelClass);
		if (selectedClass !== group) {
			expectedClass = group;
			const url = new URL(location.href);
			url.searchParams.set('class', group);
			void goto(url, { replace: true, reset: false, shallow: true }).catch(() => {
				if (token === revision) stop();
			});
		} else follow();

		const previous = title;
		title = [q.section2, q.section3].filter(Boolean).map(part =>
			english ? $topics[part!] ?? part : part
		).join(' · ') || q.section1 || '';
		if (!title || title === previous) return play();
		const key = [q.section2, q.section3].filter(Boolean).join(' · ') || q.section1 || '';
		const clip = titleAudio[key as keyof typeof titleAudio];
		if (clip) {
			playingTitle = true;
			audio.src = `https://audio.funkfragen.de/titles/${english ? 'en/heart' : 'de/thorsten'}/${clip}.mp3`;
			return play();
		}
		announce(!previous);
	}

	function question() {
		playingTitle = false;
		audio.src = questionUrl;
		play();
	}

	function announce(first: boolean) {
		const token = revision;
		if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return play();
		// Unlock this element during the initial tap before the spoken introduction.
		if (first) {
			void audio.play().catch(() => {});
			audio.pause();
		}

		// Keep one media element for the entire reading session, including class changes.
		const intro = new SpeechSynthesisUtterance(title);
		intro.lang = english ? 'en-GB' : 'de-DE';
		speaking = true;
		function finish() {
			if (token !== revision || !speaking) return;
			clearTimeout(timer);
			speaking = false;
			play();
		}
		intro.onend = intro.onerror = finish;
		timer = setTimeout(() => {
			window.speechSynthesis.cancel();
			finish();
		}, 20000);
		try { window.speechSynthesis.speak(intro); } catch { finish(); }
	}

	function toggle() {
		if (!paused) {
			cancel();
			paused = true;
		} else {
			if (failed) audio.load();
			play();
			follow();
		}
	}
</script>

<audio bind:this={audio} preload="none" on:ended={() => {
	if (index >= 0 && audio.ended && !paused) {
		if (playingTitle) question();
		else select(index + 1);
	}
}} on:pause={() => {
	if (audio.paused && !audio.ended && !speaking && audio.currentTime > 0) paused = true;
}} on:play={() => paused = false}></audio>
{#if index >= 0}
	<div class="reader" lang={english ? 'en' : 'de'}>
		<button disabled={!index} aria-label={english ? 'Previous' : 'Zurück'} on:click={() => select(index - 1)}>←</button>
		<button class="play" aria-label={paused ? (english ? 'Resume' : 'Fortsetzen') : 'Pause'} on:click={toggle}>
			{paused ? '▶' : 'Ⅱ'}
		</button>
		<button class="info" on:click={follow}>
			{tracks[index].number} · {index + 1} / {tracks.length}
			<small>{failed ? (english ? 'Audio unavailable · Retry ▶' : 'Audio fehlt · Erneut versuchen ▶') : title}</small>
		</button>
		<button disabled={index === tracks.length - 1} aria-label={english ? 'Next' : 'Weiter'} on:click={() => select(index + 1)}>→</button>
		<button aria-label={english ? 'Stop' : 'Beenden'} on:click={stop}>×</button>
	</div>
{/if}

<style>
	.reader {
		position: fixed;
		bottom: calc(.75rem + env(safe-area-inset-bottom));
		left: 50%;
		transform: translateX(-50%);
		z-index: 45;
		display: flex;
		align-items: center;
		width: min(32rem, 96vw);
		padding: .4rem;
		border-radius: 2rem;
		background: white;
		color: #111827;
		box-shadow: 0 3px 24px #0003;
	}
	:global(.dark) .reader { background: #1e293b; color: white; }
	button { width: 44px; height: 44px; cursor: pointer; }
	button:disabled { opacity: .35; cursor: default; }
	button:enabled:hover { color: var(--color-theme-1); }
	.play, .play:enabled:hover { background: var(--color-theme-1); color: white; border-radius: 50%; }
	.info { flex: 1; min-width: 0; font-size: .85rem; padding: 0 .4rem; }
	small { display: block; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
</style>
