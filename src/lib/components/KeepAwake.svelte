<script lang="ts">
	import { onMount } from 'svelte';

	onMount(() => {
		if (!navigator.wakeLock) return;
		let lock: WakeLockSentinel | undefined;
		let generation = 0;
		async function sync() {
			const ticket = ++generation;
			if (document.visibilityState !== 'visible') {
				void lock?.release().catch(() => {});
				lock = undefined;
				return;
			}
			if (lock && !lock.released) return;
			try {
				const next = await navigator.wakeLock.request('screen');
				if (ticket === generation) lock = next;
				else await next.release();
			} catch { /* Power saving and browser policies can deny the lock. */ }
		}
		void sync();
		document.addEventListener('visibilitychange', sync);
		return () => {
			generation++;
			document.removeEventListener('visibilitychange', sync);
			void lock?.release().catch(() => {});
		};
	});
</script>
