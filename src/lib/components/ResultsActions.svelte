<script lang="ts">
 import { language, t } from '$lib/stores/language';
  export let reviewLabel = 'Rückblick';
  export let onReview: (() => void) | undefined;
  export let onFinish: () => void;
</script>

<div class="mx-auto mt-10 flex w-full max-w-[25.5rem] flex-wrap justify-around gap-6 select-none">
  {#if onReview}
    <button
      class="px-6 min-[380px]:px-10 py-3 flex-1 min-w-min max-w-[12rem] rounded-full text-base font-medium shadow transition-all cursor-pointer bg-blue-600 text-white"
      on:click={onReview}
    >
      { $language !== 'de' ? (reviewLabel === 'Rückblick' ? $t("Review") : $t("Retry mistakes")) : reviewLabel }
    </button>
  {/if}
  <button
    class="px-6 min-[380px]:px-10 py-3 flex-1 min-w-min max-w-[12rem] rounded-full text-base font-medium shadow transition-all cursor-pointer bg-[color:var(--color-theme-1)] text-white"
    on:click={onFinish}
  >
    {$t("Finish", "Beenden")}
  </button>
</div>
