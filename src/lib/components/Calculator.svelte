<script lang="ts">
 import { english } from '$lib/stores/language';
	import { tick } from 'svelte';
	import { fly } from 'svelte/transition';
	import { isDarkMode } from '$lib/stores/theme';

	let open = false;
	let panel: HTMLElement;
	let handle: HTMLButtonElement;
	let launcher: HTMLButtonElement;
	let x = 10,
		y = 110,
		dx = 0,
		dy = 0;
	let display = '0',
		operator = '',
		left = 0,
		fresh = true;
	const keys = [
		'C',
		'√',
		'⌫',
		'÷',
		'7',
		'8',
		'9',
		'×',
		'4',
		'5',
		'6',
		'−',
		'1',
		'2',
		'3',
		'+',
		'±',
		'0',
		',',
		'='
	];
	const operations: Record<string, (a: number, b: number) => number> = {
		'+': (a, b) => a + b,
		'−': (a, b) => a - b,
		'×': (a, b) => a * b,
		'÷': (a, b) => a / b
	};

	function result(value: number) {
		display = Number.isFinite(value) ? String(Number(value.toPrecision(12))) : 'Fehler';
		if (display === 'Fehler') operator = '';
		fresh = true;
	}

	function press(key: string) {
		if (key === 'C') {
			operator = '';
			result(0);
		} else if (/^[0-9,]$/.test(key)) {
			if (fresh) display = '0';
			fresh = false;
			if (key === ',') {
				if (!display.includes('.')) display += '.';
			} else if (display.length < 14) display = display === '0' ? key : display + key;
		} else if (display !== 'Fehler') {
			if (key === '⌫') {
				if (!fresh) display = String(display.slice(0, -1)).replace(/^-?$/, '0');
			} else if (key === '√' || key === '±') {
				result(key === '√' ? Math.sqrt(Number(display)) : -Number(display));
				if (operator && Number.isFinite(Number(display))) fresh = false;
			} else {
				if (operator && !fresh) result(operations[operator](left, Number(display)));
				if (!Number.isFinite(Number(display))) return;
				left = Number(display);
				operator = key === '=' ? '' : key;
				fresh = true;
			}
		}
	}

	function move(px: number, py: number) {
		if (!panel) return;
		x = Math.max(0, Math.min(px, innerWidth - panel.offsetWidth));
		y = Math.max(0, Math.min(py, innerHeight - panel.offsetHeight));
	}

	async function toggle() {
		open = !open;
		await tick();
		if (open) {
			move(x, y);
			handle.focus({ preventScroll: true });
		} else launcher.focus({ preventScroll: true });
	}

	function start(e: PointerEvent) {
		if (!e.isPrimary || e.button !== 0) return;
		handle.setPointerCapture(e.pointerId);
		dx = e.clientX - x;
		dy = e.clientY - y;
	}

	function keyboard(e: KeyboardEvent) {
		if (!open || e.ctrlKey || e.metaKey || e.altKey) return;
		const aliases: Record<string, string> = {
			'/': '÷',
			'*': '×',
			'-': '−',
			'.': ',',
			Backspace: '⌫',
			Delete: 'C',
			Enter: '='
		};
		const key = aliases[e.key] ?? e.key;
		if (e.key === 'Escape') toggle();
		else if (e.target === handle && e.key.startsWith('Arrow')) {
			move(
				x + (e.key === 'ArrowRight' ? 16 : e.key === 'ArrowLeft' ? -16 : 0),
				y + (e.key === 'ArrowDown' ? 16 : e.key === 'ArrowUp' ? -16 : 0)
			);
		} else if (keys.includes(key) && (e.key !== 'Enter' || e.target === handle)) press(key);
		else return;
		e.preventDefault();
		e.stopPropagation();
	}
</script>

<svelte:window on:resize={() => move(x, y)} />
{#if open}
	<div
		class="calculator"
		bind:this={panel}
		role="dialog"
		tabindex="-1"
		aria-label={$english ? "Calculator" : "Taschenrechner"}
		class:night={$isDarkMode}
		style:left={x + 'px'}
		style:top={y + 'px'}
		on:keydown={keyboard}
		in:fly={{ x: -40, duration: 150 }}
	>
		<div class="bar">
			<button
				class="handle"
				bind:this={handle}
				title={$english ? "Drag or use the arrow keys to move" : "Zum Verschieben ziehen oder Pfeiltasten verwenden"}
				on:pointerdown={start}
				on:pointermove={(e) => {
					if (handle.hasPointerCapture(e.pointerId)) move(e.clientX - dx, e.clientY - dy);
				}}
			>
				<span aria-hidden="true">⠿</span> {$english ? "Calculator" : "Rechner"}
			</button>
			<button aria-label={$english ? "Close calculator" : "Rechner schließen"} on:click={toggle}>×</button>
		</div>
		<output
			><small>{operator ? String(left).replace('.', $english ? '.' : ',') + ' ' + operator : ''}</small
			>{$english ? (display === 'Fehler' ? 'Error' : display) : display.replace('.', ',')}</output
		>
		<div class="keys">
			{#each keys as key}
				<button class:equals={key === '='} on:click={() => press(key)}>{$english && key === ',' ? '.' : key}</button>
			{/each}
		</div>
	</div>
{:else}
	<button
		bind:this={launcher}
		class="launch"
		class:night={$isDarkMode}
		aria-label={$english ? "Open calculator" : "Rechner öffnen"}
		title={$english ? "Calculator" : "Rechner"}
		on:click={toggle}
	>
		<svg
			width="22"
			height="24"
			viewBox="0 0 22 24"
			fill="none"
			stroke="currentColor"
			stroke-width="1.5" opacity="0.85" style="transform: translateX(-2px)"
			aria-hidden="true"
		>
			<rect x="3" y="2" width="16" height="20" rx="3" /><path
				d="M6 8h10M7 12h1m2.5 0h1m2.5 0h1M7 16h1m2.5 0h1m2.5 0h1"
				stroke-linecap="round"
			/>
		</svg>
	</button>
{/if}

<style>
	.launch,
	.calculator {
		position: fixed;
		z-index: 60;
		background: white;
		color: #101828;
		box-shadow: 0 6px 26px #14263c30;
	}
	.night {
		background: #1e1e1e;
		color: #eee;
	}
	.launch {
		left: 0;
		top: 33.333%;
		transform: translateY(-50%);
		width: 40px;
		height: min(80px, 15vh);
		border-radius: 0 40px 40px 0;
		display: grid;
		place-items: center;
	}
	.calculator {
		width: min(268px, 96vw);
		max-height: 96dvh;
		overflow: auto;
		border-radius: 18px;
		padding: 12px;
		user-select: none;
	}
	button {
		cursor: pointer;
		min-height: 40px;
		min-width: 40px;
		border-radius: 10px;
		font-size: 19px;
	}
	.bar {
		display: flex;
		align-items: center;
	}
	.handle {
		flex: 1;
		cursor: grab;
		touch-action: none;
		text-align: left;
		font-size: 16px;
		font-weight: 600;
	}
	.handle:active {
		cursor: grabbing;
	}
	span {
		color: #ff3e00;
		margin: 0 6px;
	}
	output {
		display: block;
		text-align: right;
		font-size: 24px;
		padding: 6px;
		overflow: auto;
		font-variant-numeric: tabular-nums;
	}
	small {
		display: block;
		font-size: 13px;
		height: 20px;
		opacity: 0.7;
	}
	.keys {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 6px;
	}
	.keys button {
		background: #8594a620;
		height: clamp(40px, 6vh, 48px);
	}
	.keys button:nth-child(4n) {
		background: #ff40001a;
	}
	.keys button.equals {
		background: #ff3e00;
		color: white;
	}
	button:hover {
		color: #ff3e00;
	}
	@media (max-width: 860px) {
		.calculator {
			z-index: 10001;
		}
	}
</style>
