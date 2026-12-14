

<script lang="ts">
 import { english } from '$lib/stores/language';
  import StartButton from "./StartButton.svelte";
  export let questionLimit: number;
  export let onSetLimit: (limit: number) => void;
  export let onStartSession: () => void;
</script>

<div class="w-screen flex justify-center items-center min-h-screen">
  <div class="flex flex-col items-center text-center gap-6">
    <div class="flex gap-4">
      {#each [25, 100, 200] as limit}
        <button
          class="w-16 h-10 rounded-full text-sm font-medium shadow transition-all cursor-pointer"
          class:bg-[color:var(--color-theme-1)]={questionLimit === limit}
          class:text-white={questionLimit === limit}
          class:bg-white={questionLimit !== limit}
          class:text-black={questionLimit !== limit}
          on:click={() => onSetLimit(limit)}
        >
          <span aria-hidden="true">{limit}</span>
          <span class="sr-only">{$english ? "Practise" : "Teste"} {limit} {$english ? "questions" : "Fragen"}</span>
        </button>
      {/each}
    </div>
    <StartButton {onStartSession}>
      <span class="sr-only">{$english ? "Start" : "Los geht’s!"} {$english ? "(Start practice)" : "(Test starten)"}</span>
      <span aria-hidden="true">{$english ? "Start" : "Los geht’s!"}</span>
    </StartButton>
  </div>
</div>