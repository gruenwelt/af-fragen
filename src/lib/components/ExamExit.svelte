<script lang="ts">
 import { language, t } from '$lib/stores/language';
	export let last: boolean;
	export let title: string;
	export let total: number;
	export let answered: number;
	export let onSubmit: () => void;
	export let onQuit: () => void;
	let dialog: HTMLDialogElement;
	let heading: HTMLHeadingElement;
	function submit() {
		dialog.close();
		onSubmit();
	}
	export function open() {
		dialog.showModal();
		heading.focus({ preventScroll: true });
	}
</script>

<dialog
	bind:this={dialog}
	aria-labelledby="exit-title"
	class="m-auto w-[calc(100%-2rem)] max-w-md rounded-lg bg-white p-6 text-center text-inherit shadow-lg backdrop:bg-black/30 backdrop:backdrop-blur-sm"
>
	<div class="flex min-h-[368px] flex-col items-center justify-center">
		<h2 bind:this={heading} tabindex="-1" id="exit-title" class="outline-none mb-6 text-lg font-bold">{title}</h2>
		<p class="text-3xl leading-snug font-bold">{answered}{$language !== 'de' ? " " + $t("of") + " " : " von "}{total} {$t("answered", "beantwortet")}</p>
		<p class="my-5 text-sm">{$t("Quitting the exam will discard all your answers.", "Beim Abbruch der gesamten Prüfung gehen alle Antworten verloren.")}</p>
		<div class="flex w-full max-w-xs flex-col gap-3">
			<button class="bg-blue-600" on:click={() => dialog.close()}
				>{$t("Continue exam", "Weiterprüfen")}</button
			>
			<button class="bg-green-600" on:click={submit}>
				{$language !== 'de' ? (last ? $t("Submit and view results") : $t("Submit and continue →")) : last ? 'Abgeben und Ergebnis ansehen' : 'Abgeben und zum nächsten Teil →'}
			</button>
			<button class="bg-[color:var(--color-theme-1)]" on:click={onQuit}
				>{$t("Quit exam", "Gesamte Prüfung abbrechen")}</button
			>
		</div>
	</div>
</dialog>

<style>
	dialog {
		-webkit-user-select: none;
		user-select: none;
	}

	button {
		padding: 0.75rem 1rem;
		border-radius: 9999px;
		font-weight: 500;
		color: white;
		cursor: pointer;
		box-shadow: var(--shadow);
	}
</style>
