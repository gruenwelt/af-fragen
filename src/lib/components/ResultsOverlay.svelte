<script lang="ts">
 import { english } from '$lib/stores/language';
  import ResultsActions from './ResultsActions.svelte';
  import { createEventDispatcher } from 'svelte';

  export let winCount: number;
  export let questionLimit: number;

  export let timedOut = false;

  const dispatch = createEventDispatcher();

  $: passPercentage = Math.round((winCount / questionLimit) * 100);
  $: passed = winCount >= 19 && passPercentage >= 76;
</script>

<div class="fixed inset-0 z-[999] flex items-center justify-center px-4 bg-black/30 backdrop-blur-sm transition-opacity duration-300">
  <div class="bg-white rounded-lg shadow-lg p-6 max-w-md w-full text-center transform transition-all duration-300 scale-100 opacity-100 min-h-[416px] flex flex-col justify-center items-center">
    {#if timedOut}
      <p>{$english ? "Time is up." : "Die Prüfungszeit ist abgelaufen."}</p>
    {/if}
    {#if passed}
      <p class="text-lg font-bold mt-6 mb-8 leading-relaxed">🎉 {$english ? "Well done! You passed!" : "Super gemacht! Du hast bestanden!"}</p>
    {:else if passPercentage >= 60}
      <p class="text-lg font-bold mt-6 mb-8 leading-relaxed">😌 {$english ? "Almost there! Keep practising." : "Noch nicht ganz – aber du bist fast am Ziel!"}</p>
    {:else if passPercentage < 25}
      <p class="text-lg font-bold mt-6 mb-8 leading-relaxed">📚 {$english ? "A little more practice will help." : "Vielleicht hilft noch etwas Lernen?"}</p>
    {:else}
      <p class="text-lg font-bold mt-6 mb-8 leading-relaxed">💡 {$english ? "You didn’t pass this time." : "Leider nicht bestanden!"}</p>
    {/if}

    <p class="text-3xl font-bold mb-10 leading-snug {passed ? 'text-green-600' : 'text-[color:var(--color-theme-1)]'}">
      {winCount} {$english ? "correct" : "richtige Antworten"} ({passPercentage}%)
    </p>

    <ResultsActions
      onReview={timedOut ? undefined : () => dispatch('close')}
      onFinish={() => dispatch('restart')}
    />
  </div>
</div>