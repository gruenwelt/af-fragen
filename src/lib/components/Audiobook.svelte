<script lang="ts">
	import { playAudio, releaseAudio } from '$lib/utils/studyAudio';
	import titleAudio from '$lib/data/titleAudio.json';
	import { onDestroy } from 'svelte';
	import { goto } from '$app/navigation';
	import { language, topics } from '$lib/stores/language';
	import type { Question } from '$lib/types';

	type Track = Question & { section1?: string; section2?: string; section3?: string };
	export let voice: 'en' | 'de';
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
	let currentVoice = '';
	$: if (index >= 0 && locale === $language && voice !== currentVoice) {
		select(index, paused);
	}
	let locale = '';
	let title = '';
	let playingTitle = false;
	let questionUrl = '';
	$: english = $language === 'en';
	$: checkNavigation(selectedClass, $language);
	function checkNavigation(group: string, languageCode: string) {
		if (index >= 0 && (locale !== languageCode || group !== expectedClass)) { save(); reset(); }
	}

	export let ready: boolean;
	let restored = false;
	let lastSecond = -1;
	const bookmark = 'funkfragen.reader.v1';

	function save() {
		if (index < 0 || !audio) return;
		const time = playingTitle || speaking ? 0 : audio.currentTime;
		lastSecond = Math.floor(time);
		try {
			localStorage.setItem(bookmark, JSON.stringify({
				id: tracks[index].number, voice: currentVoice, locale, time
			}));
		} catch { /* Playback is independent of storage access. */ }
	}

	$: if (ready && tracks.length && audio && !restored) {
		restored = true;
		restore();
	}

	function restore() {
		try {
			const saved = JSON.parse(localStorage.getItem(bookmark) || 'null');
			if (!saved || saved.locale !== $language || !['en', 'de'].includes(saved.voice)) return;
			const next = tracks.findIndex(q => q.number === saved.id && q.topLevelClass === selectedClass);
			if (next < 0 || !Number.isFinite(saved.time) || saved.time < 0) return;
			locale = $language;
			expectedClass = selectedClass;
			voice = saved.voice;
			select(next, true);
			audio.currentTime = saved.time;
		} catch { /* Ignore unavailable or invalid bookmarks. */ }
	}

	function mediaControls(_node: HTMLElement) {
		const session = navigator.mediaSession;
		if (!session) return;
		const actions: Partial<Record<MediaSessionAction, () => void>> = {
			play: () => { if (paused) toggle(); },
			pause: () => { if (!paused) toggle(); },
			previoustrack: () => { if (index > 0) select(index - 1); },
			nexttrack: () => select(index + 1),
			stop
		};
		const keys = Object.keys(actions) as MediaSessionAction[];
		function register(enabled: boolean) {
			for (const key of keys) {
				try { session.setActionHandler(key, enabled ? actions[key]! : null); }
				catch { /* Some browsers implement only a subset of controls. */ }
			}
		}
		register(true);
		return { destroy() {
			register(false);
			session.metadata = null;
			session.playbackState = 'none';
		} };
	}

	$: if (index >= 0 && navigator.mediaSession && typeof MediaMetadata !== 'undefined') {
		navigator.mediaSession.metadata = new MediaMetadata({
			title: tracks[index].number + (title ? ' · ' + title : ''),
			artist: 'Funkfragen',
			artwork: [{ src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png' }]
		});
	}
	$: if (index >= 0 && navigator.mediaSession) {
		navigator.mediaSession.playbackState = paused ? 'paused' : 'playing';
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
		if (index >= 0) {
			try { localStorage.removeItem(bookmark); } catch { /* Storage unavailable. */ }
		}
		reset();
	}

	function reset() {
		cancel();
		index = -1;
		releaseAudio(audio);
		audio?.removeAttribute('src');
		audio?.load();
	}

	onDestroy(() => { save(); reset(); });

	export function start(id: string) {
		locale = $language;
		expectedClass = selectedClass;
		title = '';
		select(tracks.findIndex(q => q.number === id));
	}

	function play(fallbackTitle?: string) {
		const token = revision;
		paused = failed = false;
		playAudio(audio).catch(error => {
			if (token !== revision) return;
			if (playingTitle && error.name !== 'NotAllowedError') {
				if (fallbackTitle) {
					audio.src = fallbackTitle;
					return play();
				}
				revision++;
				playingTitle = false;
				audio.src = questionUrl;
				return announce(false);
			}
			paused = true;
			failed = error.name !== 'NotAllowedError';
		});
	}

	function select(next: number, stayPaused = false) {
		if (!tracks[next]) return stop();
		cancel();
		const token = revision;
		index = next;
		paused = failed = false;
		const q = tracks[index];
		const lang = currentVoice = voice;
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

		if (!stayPaused) save();
		const previous = title;
		title = [q.section2, q.section3].filter(Boolean).map(part =>
			english ? $topics[part!] ?? part : part
		).join(' · ') || q.section1 || '';
		if (stayPaused) {
			paused = true;
			return;
		}
		if (!title || title === previous) return play();
		const key = [q.section2, q.section3].filter(Boolean).join(' · ') || q.section1 || '';
		const clip = titleAudio[key as keyof typeof titleAudio];
		if (clip) {
			playingTitle = true;
			audio.src = `https://audio.funkfragen.de/titles/${lang}/${clip}.mp3`;
			// Some titles may still be in the voice folders during migration.
			const folder = lang === 'en' ? 'emma' : 'kerstin';
			return play(`https://audio.funkfragen.de/titles/${lang}/${folder}/${clip}.mp3`);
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
		const intro = new SpeechSynthesisUtterance(voice === 'en' ? title :
			[tracks[index].section2, tracks[index].section3].filter(Boolean).join(' · ') || tracks[index].section1);
		intro.lang = voice === 'en' ? 'en-GB' : 'de-DE';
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

<svelte:window on:pagehide={save} />
<audio bind:this={audio} on:timeupdate={() => {
	if (!playingTitle && Math.floor(audio.currentTime) !== lastSecond) save();
}} preload="none" on:ended={() => {
	if (index >= 0 && audio.ended && !paused) {
		if (playingTitle) question();
		else select(index + 1);
	}
}} on:pause={() => {
	if (audio.paused && !audio.ended && !speaking && audio.currentTime > 0) { paused = true; save(); }
}} on:play={() => paused = false}></audio>
{#if index >= 0}
	<div use:mediaControls class="reader" lang={english ? 'en' : 'de'}>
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
