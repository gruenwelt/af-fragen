<script lang="ts">
	import SeoHead from '$lib/components/SeoHead.svelte';
	import { exams } from '$lib/exams';
	import { base } from '$lib/routing';
</script>

<SeoHead />

<article lang="de" class="mx-auto w-full max-w-2xl self-start py-5">
	<h1>Funkfragen</h1>
	<p class="text-center">Üben Sie kostenlos für die Amateurfunkprüfung.<br />Testen Sie Ihr Wissen mit einer Probeprüfung.</p>

	<div class="my-5 space-y-4 rounded-lg border border-gray-200 bg-white p-5 shadow-md">
		<p><a href={base + '/'}>Üben</a> – Wählen Sie einen Prüfungsteil und üben Sie mit 25, 100 oder 200 zufällig ausgewählten Fragen.</p>
		<p><a href={base + '/fragen'}>Fragen</a> – Blättern Sie im Katalog oder wählen Sie ein Thema in der Seitenleiste. Die erste Antwort ist immer richtig.</p>
		<p><a href={base + '/pruefung'}>Prüfung</a> – Simulieren Sie eine Prüfung mit Zeitlimit. Zum Bestehen brauchen Sie in jedem Teil <strong>19 von 25</strong> richtigen Antworten.</p>
	</div>

	<details>
		<summary>Klassen und Prüfungsteile</summary>
		<p>V steht für Vorschriften, B für betriebliche Kenntnisse. N, E und A sind die Technikteile. Für eine Zusatzprüfung kommen nur die fehlenden Technikteile hinzu.</p>
		<ul>
			{#each exams as exam}
				<li>
					<a href={base + '/pruefung?exam=' + exam.key}>
						{exam.key.length === 1 ? 'Klasse' : 'Zusatzprüfung'} {exam.label}</a>
					<span>{exam.sections.split('').join(', ')}</span>
					<span>{exam.sections.length * 25} Fragen</span>
				</li>
			{/each}
		</ul>
	</details>

	<details>
		<summary>Zeitlimit und Auswertung</summary>
		<p>Ab „Prüfung starten“ haben Sie pro Teil 45 Minuten, für Technik A 60 Minuten. Mit den Pfeilen können Sie Antworten noch ändern.</p>
		<p>Über das rote Kreuz können Sie einen Teil abgeben oder die Prüfung abbrechen. Bei Zeitablauf gibt die App den Teil automatisch ab.</p>
		<p>Nach dem letzten Teil können Sie die Lösungen aufklappen. „Fehler wiederholen“ zeigt nur falsche und ausgelassene Fragen.</p>
	</details>

	<details>
		<summary>App offline nutzen</summary>
		<p>Öffnen Sie Funkfragen zuerst mit Internetverbindung und warten Sie, bis die Inhalte geladen sind. Für Aktualisierungen müssen Sie wieder online sein.</p>
		<p><strong>Handy</strong> – Wählen Sie im Browser „Zum Home-Bildschirm hinzufügen“ und öffnen Sie die App einmal online.</p>
		<p><strong>Computer</strong> – Klicken Sie in Chrome auf das Installationssymbol in der Adressleiste.</p>
	</details>

	<details>
		<summary>Fragenkatalog und Lernhilfen</summary>
		<p>Die Fragen stammen aus dem Katalog der <a href="https://www.bundesnetzagentur.de/amateurfunk">Bundesnetzagentur</a> (3. Auflage, März 2024). Es gilt die <a href="https://www.govdata.de/dl-de/by-2-0">Datenlizenz Deutschland – Namensnennung 2.0</a>.</p>
		<p>In der offiziellen Prüfung können die Fragen anders formuliert sein. Die Reihenfolge der Antworten ist zufällig.</p>
		<p>Für die Technikteile erhalten Sie eine Formelsammlung. Sie dürfen einen nicht programmierbaren Taschenrechner ohne Textspeicher mitbringen.</p>
		<p>Der <a href="https://www.darc.de/einsteiger/amateurfunkausbildung/#c37989">DARC</a> erklärt den Prüfungsablauf. Passende Lektionen finden Sie auf <a href="https://www.50ohm.de/">50Ohm.de</a>.</p>
	</details>

	<section>
		<h2 class="py-4 font-semibold">Über Funkfragen und Datenschutz</h2>
		<p>Funkfragen ist ein unabhängiges Open-Source-Projekt von <a href="https://www.linkedin.com/in/gw10/">Puneet P.</a> Der <a href="https://github.com/gruenwelt/af-fragen">Quellcode</a> ist auf GitHub verfügbar.</p>
		<p>Vielen Dank an <a href="https://www.afup.a36.de/">Junghard, DF1IAV</a> und <a href="https://www.youtube.com/@ArthurKonze">Arthur Konze</a> für ihre Hinweise.</p>
		<p>Die App verwendet Umami Analytics für anonyme Nutzungsstatistiken ohne Cookies.</p>
		<p>Funkfragen ist kein offizielles Angebot der Bundesnetzagentur oder des DARC. Für Richtigkeit, Vollständigkeit und Aktualität übernehmen wir keine Gewähr. Die Nutzung erfolgt auf eigene Verantwortung.</p>
	</section>
</article>

<style>
	h1 {
		color: var(--color-theme-1);
		font-size: clamp(1.4rem, 6vw, 2rem);
		font-weight: 600;
		letter-spacing: -0.035em;
		margin-bottom: 0.4rem;
	}
	a {
		color: inherit;
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 0.2em;
		text-decoration-color: var(--color-theme-1);
	}
	details {
		border-bottom: 1px solid currentColor;
		border-color: color-mix(in srgb, currentColor 18%, transparent);
	}
	summary {
		padding: 0.9rem 0;
		cursor: pointer;
		font-weight: 600;
	}
	summary::marker {
		color: var(--color-theme-1);
	}
	details p, section p, ul {
		margin-bottom: 1rem;
	}
	ul {
		display: grid;
		grid-template-columns: 1fr auto auto;
		gap: 0.85rem 1rem;
	}
	li {
		display: grid;
		grid-template-columns: subgrid;
		grid-column: 1 / -1;
		align-items: baseline;
	}
	@media (max-width: 32rem) {
		ul { grid-template-columns: 1fr auto; }
		li span:first-of-type { grid-row: 2; font-size: 0.9rem; }
		li span:last-child { grid-column: 2; grid-row: 1; }
	}
</style>
