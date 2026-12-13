<script lang="ts">
  export let color: 'green' | 'blue' = 'green';
  export let onStartSession: () => void;
</script>

<button
  class="block mx-auto px-10 py-4 text-2xl rounded-full select-none text-white shadow relative cursor-pointer"
  class:bg-blue-600={color === 'blue'}
  class:bg-green-600={color === 'green'}
  style="border-radius: 9999px"
  on:click={onStartSession}
>
  <slot />
</button>
