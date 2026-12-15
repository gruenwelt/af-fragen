<script lang="ts">

	import { translations, topics } from '$lib/stores/language';
	import { onMount } from 'svelte';
	onMount(() => {
		// Ask once on an interaction, so a browser prompt never interrupts first load.
		async function persist() {
			try {
				if (navigator.storage?.persist && !(await navigator.storage.persisted())) {
					await navigator.storage.persist();
				}
			} catch { /* Storage may be restricted in private browsing. */ }
		}
		window.addEventListener('click', persist, { once: true });
		// Prepare the selected language even when the first visit is to the home page.
		const unsubscribe = [translations.subscribe(() => {}), topics.subscribe(() => {})];
		return () => {
			window.removeEventListener('click', persist);
			unsubscribe.forEach(stop => stop());
		};
	});

	import Header from './Header.svelte';
	import '../app.css';
	import '@fontsource/inter';

	let { children } = $props();

	import { registerSW } from 'virtual:pwa-register';

	import { browser, dev } from '$app/env';
	const PROD_DOMAINS = ['funkfragen.de', 'www.funkfragen.de'];
	const isProdDomain = typeof window !== 'undefined' && PROD_DOMAINS.includes(window.location.hostname);

if (typeof navigator !== 'undefined') {
	registerSW({
	  onNeedRefresh() {},
	  onOfflineReady() {}
	});
}
</script>

<svelte:head>
  <!-- Apple icon and PWA enhancements -->
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="theme-color" content="#000000" />
	{#if browser && !dev && isProdDomain}
	  <script
	    defer
	    src="https://cloud.umami.is/script.js"
	    data-website-id="aeaf4e05-e31b-48c9-80c9-b4dc0313ed42"
	    data-domains="funkfragen.de"
	  ></script>
	{/if}
</svelte:head>

<div class="app">
	<Header />

	<main>
		{@render children()}
	</main>
</div>

<style>
	/*
	  Root app container fixed to viewport height.
	  main fills remaining space and scrolls internally.
	  header and footer do not shrink.
	*/
	.app {
		display: flex;
		flex-direction: column;
		height: 100vh; /* fixed height to viewport */
	}

	main {
		flex-grow: 1; /* fill remaining space between header and footer */
		display: flex;
		flex-direction: row;
		padding: 1rem;
		width: 100%;
		max-width: 64rem;
		margin: 0 auto;
		box-sizing: border-box;
    overflow: auto;
	}

	@media (min-width: 861px) {
		main:has(:global(.pdfpanel-overlay)) {
			--pdf-width: min(48vw, 960px);
			&:has(:global(footer.fixed)) { padding-inline: 40px; }
			max-width: none;
			width: calc(100% - var(--pdf-width));
			margin-right: var(--pdf-width);
		}
	}
</style>
