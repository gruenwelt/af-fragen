<script lang="ts">
	import en from '$lib/data/aid-en.html?raw';
	import de from '$lib/data/aid-de.html?raw';
	export let lang: 'de' | 'en';
	$: german = lang === 'de';

	$: sections = german ? ['Prüfungsinformationen','Korrekturen','Amateurfunkverordnung','Frequenzbereiche','Anmerkungen','Rufzeichenregelungen','Rufzeichensuffixe','Klubstationen','Notfunk','Rufzeichenzusätze','2-m-Bandplan','70-cm-Bandplan','Formelsammlung','Widerstandsschaltungen','Induktivität','Filter','Pegel','Rauschen','Wellenlänge und Frequenz','Weitere Formeln','Formelzeichen und Konstanten','Formelzeichen','Spezifischer Widerstand','Kabeldämpfung'] : ['Exam information','Corrections','Amateur Radio Ordinance','Frequency bands','Band notes','Call sign rules','Call sign suffixes','Club stations','Emergency services','International suffixes','2 m band plan','70 cm band plan','Formula sheet','Resistor networks','Inductance','Filters','Signal levels','Noise','Wavelength and frequency','Additional formulas','Symbols and constants','Symbol index','Resistivity','Cable attenuation'];
	let sheet: HTMLElement;
	let enlarged = false;
	function jump(event: Event) {
		const select = event.currentTarget as HTMLSelectElement;
		const target = sheet.querySelector<HTMLElement>('[data-page="' + select.value + '"]');
		if (target) sheet.scrollTop = target.offsetTop - 16;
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
	{@html german ? de : en}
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
	.tools { display:flex; align-items:center; gap: .75rem; min-height:4rem; padding:0 10rem 0 1rem; border-bottom:1px solid #8884; font-size:.875rem; font-weight:600 }
	select { min-width:0; width:6.25rem; cursor:pointer; color:inherit }
	option { background:Canvas; color:CanvasText }
	a { white-space:nowrap; text-decoration:underline; text-decoration-color:var(--color-theme-1); text-underline-offset:4px }
	.sheet { position:relative; overflow:auto; overscroll-behavior:contain; padding:1.25rem; font-size:.94rem; line-height:1.6; overflow-wrap:anywhere; text-align:start }
	small { letter-spacing:.08em; font-weight:600; font-size:.69rem }
	.intro { border-inline-start:3px solid var(--color-theme-1); padding-inline-start:.85rem; margin-bottom:1.5rem }
	h2, .sheet :global(h1) { font-size:1.55rem; font-weight:650; letter-spacing:-.03em }
	.sheet :global(p) { margin:.6rem 0 }
	.sheet :global(hr) { border-color:#8884; margin:1.5rem 0 }
	.sheet :global(ul), .sheet :global(ol) { padding-inline-start:1.25rem; list-style:revert }
	.sheet :global(h2), .sheet :global(h3), .sheet :global(p[data-page]:not([data-page="1"])) { font-weight:600; font-size:1.1rem; margin:1.2rem 0 .4rem }
	.sheet :global(table) { display:block; overflow-x:auto; font-size:.94rem; margin:1rem 0; overflow-wrap:normal }
	.sheet :global(th), .sheet :global(td) { padding:.45rem .65rem; border:1px solid #8884; min-width:5rem }
	.sheet :global(th), .sheet :global(tr:nth-child(even)) { background:#8093aa18 }
	.sheet :global(.display) { display:block; overflow-x:auto; padding:.75rem; background:#8093aa12; margin:.5rem 0; border-radius:.5rem }
	.sheet :global(math) { font-size:1.12em; width:max-content; margin:auto }
	 .chart { overflow-x:auto; margin-top:1rem }
	.chart button { display:block; width:100%; overflow:hidden; cursor:zoom-in }
	.chart button.enlarged { width:160%; cursor:zoom-out }
	.chart img { width:108%; max-width:none; height:auto; margin:0 0 -22% -4% }
	figcaption { text-align:center; font-size:.86rem; padding:.6rem 0 }
	.sheet :global(li), .sheet :global(p) { overflow-x:auto }
	.sheet :global(ol[type="a"]) { list-style-type: lower-alpha }
</style>
