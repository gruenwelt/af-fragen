<script lang="ts">
	import { language, languages, isLanguage } from '$lib/stores/language';
	import { splitPath, localPath } from '$lib/config/seoConfig';
	import { replaceState } from '$app/navigation';
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	let expanded = false;
	let root: HTMLDivElement;
	let trigger: HTMLButtonElement;
	// The previous key also stored the automatic German default.
	const preference = 'funkfragen-language-choice';
	function systemLanguage() {
		return [...(navigator.languages ?? []), navigator.language]
			.map((locale) => locale.toLowerCase().split('-')[0])
			.find(isLanguage) ?? 'de';
	}
	function selectLanguage(code: (typeof languages)[number]['code']) {
		language.set(code);
		const url = new URL(page.url.href);
		url.pathname = localPath(code, splitPath(url.pathname).route);
		replaceState(url, page.state);
		try {
			localStorage.setItem(preference, code);
		} catch {}
	}
	onMount(() => {
		let choice: string | null = null;
		try {
			choice = localStorage.getItem(preference);
			const legacy = localStorage.getItem('funkfragen-preferred-language');
			if (!choice && legacy !== 'de' && isLanguage(legacy)) choice = legacy;
		} catch {}
		language.set(splitPath(location.pathname).code ?? (isLanguage(choice) ? choice : systemLanguage()));
		return language.subscribe((code) => {
			document.documentElement.lang = code;
		});
	});
	function close() {
		expanded = false;
		trigger.focus();
	}
</script>

<svelte:window
	on:pointerdown={(e) => {
		if (!root.contains(e.target as Node)) expanded = false;
	}}
	on:keydown={(e) => {
		if (expanded && e.key === 'Escape') close();
	}}
/>
<div bind:this={root}>
	<button
		bind:this={trigger}
		aria-label="Sprache / Language"
		title="Sprache / Language"
		aria-expanded={expanded}
		on:click={() => (expanded = !expanded)}
	>
		<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"
			><path
				d="M12.87 15.07l-2.54-2.51.03-.03A17.52 17.52 0 0 0 14.07 6H17V4h-7V2H8v2H1v2h11.17A15.65 15.65 0 0 1 9 11.35 15.56 15.56 0 0 1 6.69 8h-2a17.56 17.56 0 0 0 2.98 4.56L2.58 17.58 4 19l5-5 3.11 3.11zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2zm-2.62 7 1.62-4.33L19.12 17z"
			/></svg
		>
	</button>
	{#if expanded}
		<section class="rounded-xl bg-white shadow-lg">
			{#each languages as item}
				<button
					lang={item.code}
					aria-pressed={$language === item.code}
					on:click={() => {
						selectLanguage(item.code);
						close();
					}}>{item.name}</button
				>
			{/each}
		</section>
	{/if}
</div>

<style>
	div {
		position: relative;
		z-index: 90;
	}
	button {
		cursor: pointer;
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 40px;
		width: 34px;
		color: inherit;
	}
	button[aria-expanded] {
		width: 40px;
	}
	button svg {
		width: 32px;
		height: 32px;
		padding: 5px;
		border-radius: 50%;
		background: var(--nav-background);
	}
	@media (max-width: 500px) {
		button svg {
			width: 25px;
			height: 25px;
			padding: 4px;
		}
	}
	button:hover,
	button[aria-expanded='true'],
	button[aria-pressed='true'] {
		color: var(--color-theme-1);
	}
	section {
		position: absolute;
		left: 0;
		top: 100%;
		padding: 6px;
		width: 158px;
		max-height: calc(100dvh - 60px);
		overflow-y: auto;
	}
	section button {
		width: 100%;
		justify-content: space-between;
		padding: 0 10px;
		font-size: 15px;
	}
	button[aria-pressed='true']::after {
		content: '✓';
	}
</style>
