<script lang="ts">
  export let reviewLabel = 'Rückblick';
  export let onReview: (() => void) | undefined;
  export let onFinish: () => void;
</script>

<div class="mx-auto mt-10 flex max-w-[25.5rem] flex-wrap justify-around gap-6 select-none">
  {#if onReview}
    <button
      class="px-2 sm:px-4 py-3 min-w-0 flex-1 max-w-[12rem] rounded-full text-base font-medium shadow transition-all cursor-pointer bg-blue-600 hover:bg-blue-700 text-white"
      on:click={onReview}
    >
      {reviewLabel}
    </button>
  {/if}
  <button
    class="px-2 sm:px-4 py-3 min-w-0 flex-1 max-w-[12rem] rounded-full text-base font-medium shadow transition-all cursor-pointer bg-[color:var(--color-theme-1)] text-white"
    on:click={onFinish}
  >
    Beenden
  </button>
</div>
