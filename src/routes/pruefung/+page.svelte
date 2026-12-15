<script lang="ts">
 import KeepAwake from '$lib/components/KeepAwake.svelte';
 import SeoHead from "$lib/components/SeoHead.svelte";

 import { language, t, translations } from '$lib/stores/language';
	import { browser } from '$app/env';
	import { isMobile } from '$lib/stores/device';
	import ExamExit from '$lib/components/ExamExit.svelte';
	let exitDialog: ExamExit;
	import ResultsActions from '$lib/components/ResultsActions.svelte';
	import StartButton from '$lib/components/StartButton.svelte';
	import QuestionCard from '$lib/components/QuestionCard.svelte';
	import NavigationButtons from '$lib/components/Buttons.svelte';
	import SessionFooter from '$lib/components/SessionFooter.svelte';
	import Calculator from '$lib/components/Calculator.svelte';
	import PdfPanel from '$lib/components/PdfPanel.svelte';
	import { isDarkMode } from '$lib/stores/theme';
	import { onDestroy } from 'svelte';
	import { collectQuestions } from '$lib/utils/questionLoader';
	import { getShuffledAnswers } from '$lib/utils/shufflingAnswers';
	import 'katex/dist/katex.min.css';

	let names: Record<string,string>;
 $: names = $language !== 'de' ? {V:$t("Regulations"), B:$t("Operating procedures"), N:$t("Technical N"), E:$t("Technical E"), A:$t("Technical A")} : {
		V: 'Vorschriften',
		B: 'Betriebliche Kenntnisse',
		N: 'Technik N',
		E: 'Technik E',
		A: 'Technik A'
	};
	import { base, page } from '$lib/routing';
	import { beforeNavigate } from '$app/navigation';
	import { selectedExam } from '$lib/exams';
	$: exam = selectedExam(browser ? $page.url.searchParams.get('exam') : null);
	$: title = ($language !== 'de' ? (exam.key.length === 1 ? $t("Class") + " " : $t("Upgrade") + " ") : exam.key.length === 1 ? 'Klasse ' : 'Zusatzprüfung ') + exam.label;
	beforeNavigate(({ from, to, cancel }) => {
		if (
			from?.url.href !== to?.url.href &&
			['exam', 'pause'].includes(mode) &&
			!confirm('Laufende Prüfung abbrechen?')
		)
			cancel();
	});
	const minutes = (id: string) => (id === 'A' ? 60 : 45);
	type Item = {
		number: string;
		questionHtml: string;
		picture_question?: string;
		answers: { html?: string; picture?: string; originalIndex: number }[];
		pick: number;
	};
	type Result = { id: string; score: number; items: Item[] };
	let mode = 'setup',
		parts: string[] = [],
		step = 0,
		pos = 0,
		remaining = 0,
		deadline = 0;
	const missed = (q: Item) => q.answers[q.pick]?.originalIndex !== 0;
	$: retries = results.map(r => ({ id: r.id, items: r.items.filter(missed) }))
		.filter(r => r.items.length);
	function retryMissed() {
		parts = retries.map(r => r.id);
		step = 0;
		begin();
	}
	let results: Result[] = [],
		items: Item[] = [],
		clock: ReturnType<typeof setInterval>;
	let bank: ReturnType<typeof collectQuestions> = [];
	let root: HTMLElement;
	$: plan = exam.sections.split('');
	$: resetForExam(exam.key);
	function resetForExam(_key: string) {
		clearInterval(clock);
		mode = 'setup';
	}

	$: id = parts[step];
	$: current = items[pos];
	$: failed = results.filter((r) => r.score < 19);
	$: answered = items.filter((q) => q.pick >= 0).length;
	function top() {
		root.parentElement?.scrollTo(0, 0);
	}
	async function start(ids: string[]) {
		mode = 'loading';
		top();
		try {
			if (!bank.length)
				bank = collectQuestions(
					(await import('$lib/data/fragenkatalog3b_prerendered.json')).default
				);
			parts = ids;
			step = 0;
			begin();
		} catch {
			mode = 'error';
		}
	}
	function begin() {
		const key = parts[step];
		const retry = results.find(r => r.id === key);
		if (retry) {
			items = retry.items.filter(missed).map(q => ({ ...q, pick: -1 }));
		} else {
			const pool = bank.filter(
				(q) =>
					q.topLevelClass === ({ N: '1', E: '2', A: '3' } as Record<string, string>)[key] ||
					q.topLevelClass === key
			);
			if (pool.length < 25) {
				mode = 'error';
				return;
			}
			items = Array.from({ length: 25 }, () => {
				const q = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
				return { ...q, answers: getShuffledAnswers(q), pick: -1 } as unknown as Item;
			});
		}
		pos = 0;
		mode = 'exam';
		remaining = minutes(key) * 60;
		deadline = Date.now() + remaining * 1000;
		clock = setInterval(tick, 250);
		top();
	}
	function tick() {
		remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
		if (!remaining) finish();
	}
	function finish() {
		if (mode !== 'exam') return;
		clearInterval(clock);
		const previous = results.find(r => r.id === id);
		const merged = previous
			? previous.items.map(q => items.find(item => item.number === q.number) ?? q)
			: items;
		const result = { id, items: merged, score: merged.length - merged.filter(missed).length };
		results = previous ? results.map(r => r.id === id ? result : r) : [...results, result];
		mode = step + 1 < parts.length ? 'pause' : 'results';
		top();
	}
	function nextQuestion() {
		tick();
		if (mode !== 'exam') return;
		if (pos < items.length - 1) {
			pos++;
			top();
			return;
		}
		if (answered < items.length) {
			exitDialog.open();
			return;
		}
		submitAndAdvance();
	}
	function submitAndAdvance() {
		if (mode !== 'exam') return;
		finish();
		if (step + 1 < parts.length) {
			step++;
			begin();
		}
	}
	function quitExam() {
		clearInterval(clock);
		items = [];
		results = [];
		mode = 'setup';
		top();
	}
	onDestroy(() => clearInterval(clock));
</script>

<SeoHead />
<div class="exam" class:active={mode === 'exam'} bind:this={root}>
	{#if mode === 'setup'}
		<div class="intro">
			<h1>{title}</h1>
			<p>{plan.length * 25} {$t("questions", "Fragen")} · {plan.reduce((sum, key) => sum + minutes(key), 0)}{$language !== 'de' ? " " + $t("minutes") : " Minuten"}</p>
		</div>
		<article class="my-5 rounded-lg border border-gray-200 bg-white p-4 shadow-md">
			{#each plan as key}
				<div class="row">
					<i>{key}</i><span class="flex-1">{names[key]}</span><span class="count">25 {$t("questions", "Fragen")}</span><span>{minutes(key)} min</span>
				</div>
			{/each}
			<p>{$t("You need at least 19 out of 25 correct in each section. Results appear at the end.", "Mindestens 19 von 25 richtig pro Teil. Die Auswertung folgt am Schluss.")}</p>
		</article>
		<StartButton
			onStartSession={() => {
				results = [];
				start(plan);
			}}>{$t("Start exam", "Prüfung starten")}</StartButton
		>
	{:else if mode === 'exam'}
		<KeepAwake />
		{#key current.number}
			<QuestionCard
				q={current}
				{base}
				examMode
				shuffledAnswers={current.answers}
				selectedAnswerIndex={current.pick < 0 ? null : current.pick}
				onSelect={(index) => {
					tick();
					if (mode === 'exam') items[pos].pick = index;
				}}
			/>
		{/key}
		<SessionFooter
			currentIndex={pos}
			limitedQuestions={items}
			winCount={null}
			part={($isMobile ? id : names[id]) + ' ' + (step + 1) + ' / ' + parts.length}
			timer={Math.floor(remaining / 60) + ':' + String(remaining % 60).padStart(2, '0')}
			on:showResults={() => exitDialog.open()}
		/>
		<NavigationButtons
			currentIndex={pos}
			questionLimit={items.length}
			isDarkMode={$isDarkMode}
			sessionActive
			allowNextAtEnd
			showToggle={false}
			open={false}
			on:prev={() => {
				pos--;
				top();
			}}
			on:next={nextQuestion}
		/>
		<Calculator />
		<PdfPanel title="Hilfsmittel" />
		<ExamExit
			bind:this={exitDialog}
			title={names[id]}
			{answered}
			total={items.length}
			last={step + 1 === parts.length}
			onSubmit={submitAndAdvance}
			onQuit={quitExam}
		/>
	{:else if mode === 'pause'}
		<section>
			<h2>{remaining === 0 ? ($language !== 'de' ? $t("Time is up ·") + " " : 'Zeit abgelaufen · ') : ''}{names[id]}{$language !== 'de' ? " " + $t("submitted") : " abgegeben"}</h2>
			<p>
				{$t("Next up", "Als Nächstes folgt")} {names[parts[step + 1]]} {$t("with", "mit")} {retries.find(r => r.id === parts[step + 1])?.items.length ?? 25} {$t("questions", "Fragen")} {$language === "de" || $language === "en" ? "in" : "·"} {minutes(parts[step + 1])}{$language !== 'de' ? " " + $t("minutes") : " Minuten"}.
			</p>
		</section>
		<StartButton
			onStartSession={() => {
				step++;
				begin();
			}}>{$t("Start next section", "Nächsten Teil starten")} →</StartButton
		>
	{:else if mode === 'results'}
		<h1>{title} · {failed.length ? ($t("Failed", 'Nicht bestanden')) : ($t("Passed", 'Bestanden'))}</h1>
		{#if failed.length === 1 && failed[0].score >= 17}<p>
				{$t("The chair may allow an oral re-examination.", "Eine mündliche Nachprüfung ist nach Entscheidung des Vorsitzes möglich.")}
			</p>{/if}
		<article class="my-5 rounded-lg border border-gray-200 bg-white p-4 shadow-md">
			{#each results as r}
				<details>
					<summary
						>{names[r.id]} · {r.score}/25 · {r.score >= 19
							? ($t("Passed", 'Bestanden'))
							: ($t("Failed", 'Nicht bestanden'))}</summary
					>
					{#each r.items as q}
						{#if missed(q)}
							<h3>{q.number} · {@html q.questionHtml}</h3>{#if $language !== 'de'}<p dir="auto">{@html $translations[q.number]?.[0] ?? ""}</p>{/if}
							{#if q.picture_question}<img
									src={'/svgs-2x/' + q.picture_question + '.svg'}
									alt="Abbildung"
								/>{/if}
							{#each q.answers as a, j}
								{#if j === q.pick || a.originalIndex === 0}
									<p>
										{j !== q.pick ? ($t("Correct", 'Richtig')) : a.originalIndex === 0 ? ($t("Your answer (correct)", 'Deine Antwort (richtig)')) : ($t("Your answer", 'Deine Antwort'))} — {@html a.html ?? ''}{#if $language !== 'de'}<br/><bdi>{@html $translations[q.number]?.[a.originalIndex+1] ?? ''}</bdi>{/if}
									</p>
									{#if a.picture}<img src={'/svgs-2x/' + a.picture + '.svg'} alt="Antwort" />{/if}
								{/if}
							{/each}
						{/if}
					{/each}
				</details>
			{/each}
			<ResultsActions
				reviewLabel="Fehler wiederholen"
				onReview={retries.length ? retryMissed : undefined}
				onFinish={quitExam}
			/>
		</article>
	{:else if mode === 'error'}<p>{$t("Could not load questions.", "Fragen konnten nicht geladen werden.")}</p>
		<button on:click={() => (mode = 'setup')}>{$t("Back", "Zurück")}</button>
	{:else}<p>{$t("Loading questions…", "Fragen werden geladen …")}</p>{/if}
</div>

<style>
	.exam.active {
		width: 100%;
		max-width: 42rem;
		padding: 10px 1rem 200px;
	}

	.exam {
		width: min(100%, 720px);
		margin: 0 auto;
		color: inherit;
		padding-bottom: 48px;
		height: max-content;
		font-family: Inter, sans-serif;
	}

	.row {
		display: flex;
		align-items: center;
		gap: 12px;
	}
	.exam h1 {
		font-size: clamp(23px, 5vw, 36px);
		font-weight: 750;
		letter-spacing: -1px;
		text-align: center;
		margin: 0;
	}
	.exam p {
		font-size: 15px;
		line-height: 1.55;
		margin: 6px 0 16px;
		color: #425a70;
	}
	.exam h2 {
		margin: 20px 0 9px;
		font-size: 16px;
		font-weight: 700;
	}
	button,
	section {
		background: white;
		border-radius: 16px;
		box-shadow: 0 2px 6px #1636500d;
		padding: 14px;
		border: 1px solid #becfdc;
	}
	button {
		color: inherit;
		cursor: pointer;
		font: inherit;
		font-weight: 600;
		text-align: left;
	}
	button:disabled {
		opacity: 0.45;
	}
	button:hover {
		border-color: var(--color-theme-1);
	}
	section {
		padding: 22px;
		margin: 20px 0;
	}
	section h2:first-child {
		margin-top: 0;
	}
	.row {
		padding: 8px 0;
	}
	.row + .row {
		border-top: 1px solid #e6edf2;
	}
	i {
		font-style: normal;
		font-weight: bold;
		color: var(--color-theme-1);
		background: #fff1eb;
		display: grid;
		place-items: center;
		min-width: 30px;
		height: 30px;
		border-radius: 9px;
	}
	h3 {
		font-weight: 600;
		margin: 18px 0;
		overflow: auto;
	}
	img {
		max-width: 90%;
		max-height: 300px;
		margin: auto;
	}
	summary {
		cursor: pointer;
		font-weight: 600;
		padding: 12px 0;
	}
	@media (max-width: 620px) {
		.exam.active,
		.exam:has(.intro) {
			padding-inline: 0.25rem;
			max-width: none;
		}
		section {
			padding: 12px;
		}
		.row {
			gap: 5px;
		}
		.row .count {
			display: none;
		}
		.exam p {
			font-size: 14px;
		}
		.exam h2 {
			margin-top: 14px;
		}
	}
	.exam:has(.intro) {
		margin: auto;
		max-width: 540px;
		padding-block: 20px;
	}
	.intro,
	.intro h1 {
		text-align: center;
	}
	.intro h1 {
		font-size: 1.75rem;
	}
	.intro + article p {
		text-align: center;
		margin: 18px 0 0;
	}
	:global(.dark) article.bg-white {
		background-color: #1e1e1e;
		color: #eee;
		border-color: #444;
	}
	:global(.dark) section,
	:global(.dark) button {
		background: #202b36;
		border-color: #485461;
	}
	:global(.dark) .exam p {
		color: #d5e0eb;
	}
	:global(.dark) .row {
		border-color: #485461;
	}
</style>
