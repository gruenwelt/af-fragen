<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$lib/routing';
	import { language } from '$lib/stores/language';
	import { metadata, splitPath } from '$lib/config/seoConfig';

	let mounted = false;
	onMount(() => {
		document.head.querySelectorAll('[data-seo]').forEach(tag => tag.remove());
		mounted = true;
	});
</script>

<svelte:head>
	{#if mounted}
		{@html metadata($language, splitPath($page.url.pathname).route)}
	{/if}
</svelte:head>
