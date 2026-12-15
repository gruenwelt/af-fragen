<script lang="ts">
	import en from '$lib/data/aid-en.html?raw';
	import de from '$lib/data/aid-de.html?raw';
	export let lang: 'de' | 'en';
	$: german = lang === 'de';

	$: sections = german ? ['Prüfungsinformationen','Korrekturen','Amateurfunkverordnung','Frequenzbereiche','Anmerkungen','Rufzeichenregelungen','Rufzeichensuffixe','Klubstationen','Notfunk','Rufzeichenzusätze','2-m-Bandplan','70-cm-Bandplan','Formelsammlung','Widerstandsschaltungen','Induktivität','Filter','Pegel','Rauschen','Wellenlänge und Frequenz','Weitere Formeln','Formelzeichen und Konstanten','Formelzeichen','Spezifischer Widerstand','Kabeldämpfung'] : ['Exam information','Corrections','Amateur Radio Ordinance','Frequency bands','Band notes','Call sign rules','Call sign suffixes','Club stations','Emergency services','International suffixes','2 m band plan','70 cm band plan','Formula sheet','Resistor networks','Inductance','Filters','Signal levels','Noise','Wavelength and frequency','Additional formulas','Symbols and constants','Symbol index','Resistivity','Cable attenuation'];
	// Both documents follow the same table order.
	function formatTables(html: string) {
		let index = 0;
		return html.replace(/<table\b/g, () => `<div class="table-frame"><table data-grid="${++index}"`)
			.replaceAll('</table>', '</table></div>');
	}

	let sheet: HTMLElement;
	let enlarged = false;
	function jump(event: Event) {
		const select = event.currentTarget as HTMLSelectElement;
		const target = sheet.querySelector<HTMLElement>('[data-page="' + select.value + '"]');
		if (target) sheet.scrollTop = (target.closest<HTMLElement>('.table-frame') ?? target).offsetTop - 16;
		select.selectedIndex = 0;
	}
</script>

<div class="tools">
	<select aria-label={german ? 'Abschnitt wählen' : 'Jump to section'} on:change={jump}>
		<option value="" disabled selected>{german ? 'Inhalt' : 'Contents'}</option>
		{#each sections as section, i}
			<option value={i+1}>{section}</option>
		{/each}
	</select>
	<a href="/original.html" target="_blank" rel="noopener" aria-label={german ? 'Deutsche Originalseiten öffnen' : 'Open original German pages'}>PDF ↗</a>
</div>
<div class="sheet" {lang} bind:this={sheet}>
	<div class="intro">
		<small>{german ? 'AMATEURFUNK · DEUTSCH' : 'AMATEUR RADIO · ENGLISH TRANSLATION'}</small>
		<h2>{german ? 'Prüfungshilfsmittel' : 'Examination aid'}</h2>
	</div>
	{@html formatTables(german ? de : en)}
	<figure>
		<div class="chart">
			<button type="button" class:enlarged aria-label={german ? 'Kabeldiagramm vergrößern' : 'Zoom cable diagram'} aria-pressed={enlarged} on:click={() => enlarged = !enlarged}>
				<img alt={german ? 'Dämpfungsdiagramm für Koaxialkabel' : 'Coaxial cable attenuation diagram'} src="/pdf-images/Hilfsmittel_12062024-2/page-024.jpg" width="1373" height="2199" />
			</button>
		</div>
		<figcaption>{german ? 'Kabeldämpfung ·' : 'Coaxial cable attenuation ·'} {german ? (enlarged ? 'Zurücksetzen' : 'Zum Vergrößern tippen') : enlarged ? 'Tap to reset' : 'Tap to enlarge'}</figcaption>
	</figure>
</div>

<style>
	.tools { display:flex; align-items:center; gap: .75rem; min-height:4rem; padding:0 10rem 0 1rem; border-bottom:1px solid #8884; font-size:.94rem; font-weight:600 }
	select { min-width:0; width:6.25rem; cursor:pointer; color:inherit }
	option { background:Canvas; color:CanvasText }
	a { white-space:nowrap; text-decoration:underline; text-decoration-color:var(--color-theme-1); text-underline-offset:4px }
	.sheet { position:relative; overflow:auto; overscroll-behavior:contain; padding:1.25rem; font-size:.94rem; line-height:1.6; overflow-wrap:anywhere; text-align:start }
	small { letter-spacing:.08em; font-weight:600; font-size:inherit }
	.intro { border-inline-start:3px solid var(--color-theme-1); padding-inline-start:.85rem; margin-bottom:1.5rem }
	.sheet .intro h2, .sheet :global(h1) { font-size:1.55rem; font-weight:650; letter-spacing:-.03em }
	.sheet :global(p) { margin:.6rem 0 }
	.sheet :global(hr) { border-color:#8884; margin:1.5rem 0 }
	.sheet :global(ul), .sheet :global(ol) { padding-inline-start:1.25rem; list-style:revert }
	.sheet > :global(h2), .sheet :global(h3),
	.sheet :global([data-page]:is(p,ol):not([data-page="1"],[data-page="5"])) {
		font-weight:600; font-size:1.1rem; margin:1.2rem 0 .4rem
	}
	.sheet :global(.table-frame) { container-type:inline-size; margin:1rem 0 }
	.sheet :global(table) { width:100%; table-layout:fixed; font:inherit; border-collapse:collapse }
	.sheet :global(th), .sheet :global(td) {
		padding:.45rem .55rem; border:1px solid #8884; text-align:start;
		vertical-align:middle; hyphens:auto; overflow-wrap:anywhere
	}
	.sheet :global(th) { font-weight:600 }
	.sheet :global(caption) { text-align:start; margin-bottom:.65rem; font-size:.94rem }
	.sheet :global(table[data-grid="1"]) { font-size:clamp(.75rem,2.25cqi,.94rem); line-height:1.4 }
	.sheet :global(table[data-grid="1"] :is(th,td)) { padding:.45rem .45cqi; text-align:center; hyphens:none }
	.sheet :global(table[data-grid="1"] th:first-child) { width:7% }
	.sheet :global(table[data-grid="1"] th:nth-child(2)) { width:23% }
	.sheet :global(table[data-grid="1"] th:nth-child(3)) { width:9% }
	.sheet :global(table[data-grid="1"] th:last-child) { width:14% }
	@container (max-width: 34rem) {
		.sheet :global(table) { font-size:.83rem; line-height:1.4 }
		.sheet :global(th), .sheet :global(td) { padding:.4rem .24rem }
	}
	@container (max-width: 26rem) {
		.sheet :global(table[data-grid="1"] th:first-child) { width:1.6rem }
		.sheet :global(table[data-grid="1"] th:nth-child(2)) { width:22% }
		.sheet :global(table[data-grid="1"] th:nth-child(3)) { width:2.9rem }
	}
	@media(max-width:480px) { .sheet { padding-inline:.6rem } }
	.sheet :global(table:is([data-grid="12"],[data-grid="13"]) th:nth-child(odd)) { width:23% }
	.sheet :global(table:is([data-grid="2"],[data-grid="3"]) th:last-child) { width:17% }
	.sheet :global(table:is([data-grid="5"],[data-grid="6"]) th:nth-child(2)) { width:18% }
	.sheet :global(table[data-grid="9"] th:nth-child(3)) { width:37% }
	.sheet :global(table[data-grid="9"] th:nth-child(2)) { width:14% }
	.sheet :global(td math) { width:auto; font-size:inherit }
	.sheet :global(td math semantics > mrow) {
		display:flex; flex-wrap:wrap; align-items:center; max-width:100%; row-gap:.2rem
	}
	@container (max-width: 37rem) {
		.sheet :global(table:is([data-grid="12"],[data-grid="13"]) tr) {
			display:grid; grid-template-columns:45% 55%
		}
		.sheet :global(table:is([data-grid="12"],[data-grid="13"]) :is(td,th)) {
			width:auto; min-width:0; align-content:center
		}
		.sheet :global(table:is([data-grid="12"],[data-grid="13"]) th:nth-child(n+3)) { display:none }
	}
	.sheet :global(th), .sheet :global(tr:nth-child(even)) { background:#8093aa18 }
	.sheet :global(.display) { display:block; font-size:.94rem; font-weight:400; overflow-x:auto; padding:.75rem; background:#8093aa12; margin:.5rem 0; border-radius:.5rem }
	.sheet :global(math) { font-size:inherit; width:max-content; margin:auto }
	 .chart { overflow-x:auto; margin-top:1rem }
	.chart button { display:block; width:100%; overflow:hidden; cursor:zoom-in }
	.chart button.enlarged { width:160%; cursor:zoom-out }
	.chart img { width:108%; max-width:none; height:auto; margin:0 0 -22% -4% }
	figcaption { text-align:center; font-size:inherit; padding:.6rem 0 }
	.sheet :global(li), .sheet :global(p) { overflow-x:auto }
	.sheet :global(ol[type="a"]) { list-style-type: lower-alpha }
</style>
