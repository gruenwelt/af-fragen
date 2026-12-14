<script lang="ts">
 import { english } from '$lib/stores/language';
  import { createEventDispatcher } from 'svelte';
  export let currentIndex: number;
  export let limitedQuestions: any[] = [];
  export let winCount: number | null;
  export let part = '';
  export let timer: string | null = null;

  const dispatch = createEventDispatcher();
</script>

{#if limitedQuestions.length > 0}
  <footer
    class="fixed bottom-[10px] left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur px-4 rounded-full shadow flex justify-between items-center z-50 {part ? 'w-[min(90%,32rem)]' : 'w-[calc(60%)]'} max-w-full md:max-w-xl"
    aria-label="Session progress and controls"
  >
    {#if part}
      <span class="ml-1 text-sm whitespace-nowrap">{part}</span>
    {/if}

    <!-- Progress -->
    <div class="{part ? 'whitespace-nowrap' : 'w-[25%] ml-1'} flex justify-start items-center text-sm">
      {currentIndex + 1} / {limitedQuestions.length}
    </div>

    {#if timer}
      <div class="w-[25%] flex justify-center items-center text-sm whitespace-nowrap truncate font-bold" aria-live="polite">
        {timer}
      </div>
    {/if}

    {#if winCount !== null && timer}
      <div class="w-[25%] flex justify-center items-center text-sm text-green-600 whitespace-nowrap truncate font-bold">
        {winCount}
      </div>
    {:else if winCount !== null}
      <div class="w-[50%] flex justify-center items-center text-sm text-green-600 whitespace-nowrap truncate font-bold">
        {winCount}
      </div>
    {/if}

    <!-- Results Button -->
    <div class="{part ? 'shrink-0 -mr-4' : 'w-[25%] mr-[-20px]'} flex justify-end items-center pr-0">
      <button
        class="w-12 h-12 rounded-full bg-red-500 text-lg font-bold cursor-pointer text-white flex items-center justify-center"
        on:click={() => dispatch('showResults')}
        aria-label={part ? ($english?'Exam options':'Prüfungsoptionen') : 'Show results'}
        title={part ? ($english?'Exam options':'Prüfungsoptionen') : undefined}
      >
        <svg xmlns="http://www.w3.org/2000/svg" 
             fill="none" 
             viewBox="0 0 24 24" 
             stroke-width="2" 
             stroke="currentColor" 
             class="w-6 h-6">
          <path stroke-linecap="round" 
                stroke-linejoin="round" 
                d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  </footer>
{/if}

<style>
  @media (min-width: 861px) {
    :global(main:has(.pdfpanel-overlay)) footer {
      left: calc((100% - var(--pdf-width)) / 2);
      max-width: min(36rem, 100% - var(--pdf-width) - 1rem);
    }
  }
</style>
