<script lang="ts">
  import { cacheOffline } from '$lib/utils/cacheOffline';
  import { language, t } from '$lib/stores/language';
  import { createEventDispatcher } from 'svelte';
  import { isDarkMode } from '$lib/stores/theme';
  import { browser } from '$app/env';
import { onDestroy, onMount } from 'svelte';

  const dispatch = createEventDispatcher();

  export let showToggle: boolean = true;
  export let open: boolean = false;
  export let title: string = 'Dokument';

  let pdfLanguage: 'en' | 'de';
  $: pdfLanguage = $language === 'en' ? 'en' : 'de';
  $: manifest = pdfLanguage === 'en'
    ? '/pdf-images/Hilfsmittel_12062024_en/manifest.json'
    : '/pdf-images/Hilfsmittel_12062024-2/manifest.json';
  $: pageLabel = pdfLanguage === 'en' ? 'Page' : 'Seite';
  $: if (browser && open) void fetchManifest(manifest);


  // —— Manifest: single consolidated state & helpers ——
  type PagesManifest = { pages?: string[] };
  let mImages: string[] = [];
  let mLoading = false;
  let mError = '';

  $: panelTone = $isDarkMode
    ? 'bg-[#1e1e1e] border-l border-gray-600 text-gray-200'
    : 'bg-white border-l border-gray-200 text-gray-700';

  // —— Manifest fetcher ——
  async function fetchManifest(path: string) {
    if (!path) return;
    mLoading = true;
    mError = '';
    try {
      const res = await fetch(path);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: PagesManifest = await res.json();
      if (path !== manifest) return;
      const pages = Array.isArray(data?.pages) ? data.pages : [];
      mImages = (pages as (string | undefined)[]).filter(Boolean) as string[];
      if (!mImages.length) throw new Error('Ungültiges Manifest');
      cacheOffline(mImages);
    } catch (e: any) {
      if (path !== manifest) return;
      mImages = [];
      mError = e?.message || 'Manifest konnte nicht geladen werden';
    } finally {
      if (path === manifest) mLoading = false;
    }
  }


  onMount(() => {
    window.addEventListener('keydown', onKey);
  });

  function close() {
    open = false;
    dispatch('close');
  }

  function onKey(e: KeyboardEvent) {
    if (!open) return;
    if (e.key === 'Escape') close();
  }

  onDestroy(() => {
    window.removeEventListener('keydown', onKey);
  });
</script>

{#if open}
  <div class="pdfpanel-overlay">
    <button type="button" class="pdfpanel-backdrop" aria-label={$t("Close", "Schließen")} on:click={close}></button>

    <div
      class={`pdfpanel ${panelTone}`}
      role="dialog"
      aria-label={$t("Reference sheets", title)}
    >
      <div class="pdf-controls absolute top-3 right-3 flex gap-2">
        {#if $language === 'en'}
          {#each ['en', 'de'] as code}
            <button
              class="reference-control" type="button"
              aria-label={code === 'en' ? 'English PDF' : 'German PDF'}
              aria-pressed={pdfLanguage === code}
              on:click={() => pdfLanguage = code === 'en' ? 'en' : 'de'}
            >{code.toUpperCase()}</button>
          {/each}
        {/if}
        <button type="button" class="pdfpanel-close reference-control" on:click={close} aria-label={$t("Close", "Schließen")}>
          <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div class="pdfpanel-body">
        {#if mLoading}
          <div class="pdfpanel-empty">{$t("Loading pages…", "Lade Seiten…")}</div>
        {:else if mError}
          <div class="pdfpanel-empty">{mError}</div>
        {:else if mImages && mImages.length}
          {#if mImages.length > 0}
            <!-- Render first page without lazy loading -->
            <img
              class="panel-image"
              src={mImages[0]}
              alt={pageLabel + " 1"}
              decoding="async"
            />
            <!-- Render remaining pages lazily -->
            {#each mImages.slice(1) as imgSrc, i}
              <img
                class="panel-image"
                src={imgSrc}
                alt={`${pageLabel} ${i + 2}`}
                loading="lazy"
                decoding="async"
              />
            {/each}
          {/if}
        {:else}
          <div class="pdfpanel-empty">{$t("No images found.", "Keine Bilder gefunden.")}</div>
        {/if}
      </div>
    </div>
  </div>
{/if}

{#if showToggle && !open}
  <button
    class={`fixed right-0 top-1/3 -translate-y-1/2 z-[10000]
         w-10 h-20 rounded-l-full shadow-lg
         flex items-center justify-center text-4xl cursor-pointer
         transition-opacity duration-300 motion-reduce:transition-none
         ${$isDarkMode
           ? 'bg-[#1e1e1e] text-gray-200 hover:bg-[#2a2a2a]'
           : 'bg-white text-gray-700 hover:bg-gray-50'}
         focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-500`}
    on:click={() => { open = true; dispatch('toggle'); }}
    aria-label={$t("Open PDF", "PDF öffnen")}
  >
    <svg width="22" height="24" viewBox="0 0 22 24" fill="none" stroke="currentColor" stroke-width="1.5" style="transform: translateX(2px)" aria-hidden="true">
      <rect x="2" y="3" width="18" height="18" rx="3" />
      <path d="M2 9h18M2 15h18M8 9v12" />
    </svg>
  </button>
{/if}

<style>
  .pdfpanel-overlay { position: fixed; inset: 0; z-index: 9999; }
  .pdfpanel-backdrop { position: absolute; inset: 0; background: rgba(0,0,0,0.5); border: 0; padding: 0; margin: 0; }
  .pdfpanel { position: absolute; right: 0; top: 0; height: 100%; width: 100%; max-width: 960px; display: flex; flex-direction: column; }
  .pdfpanel-body { flex: 1 1 auto; min-height: 0; overflow: auto; overscroll-behavior: contain; display: flex; flex-direction: column; }

  .panel-image { display: block; width: 100%; height: auto; margin: 0 0 1px 0; }
  img.panel-image { max-width: 100%; height: auto; -webkit-user-drag: none; user-select: none; }

  :global(.pdfpanel-empty) { padding: 1rem; font-size: 0.9rem; opacity: 0.7; }

  @media (min-width: 861px) {
    .pdfpanel-overlay { z-index: 40; inset: 3rem 0 0 auto; width: var(--pdf-width); }
    .pdfpanel-backdrop { display: none; }
  }
</style>