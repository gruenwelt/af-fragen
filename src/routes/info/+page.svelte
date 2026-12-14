<script lang="ts">
 import { language, t } from "$lib/stores/language";
	import SeoHead from '$lib/components/SeoHead.svelte';
	import { exams } from '$lib/exams';
	import { localPath } from '$lib/config/seoConfig';
	$: base = localPath($language, '');
</script>

<SeoHead />
{#if $language !== 'de'}
<article lang={$language} dir={$language === 'ar' ? 'rtl' : 'ltr'} class="mx-auto w-full max-w-2xl self-start py-5">
 <h1>Funkfragen</h1>
 <p class="text-center">{$t("Prepare for the German amateur radio exam for free.")}<br/>{$t("Test your knowledge with a timed mock exam.")}</p>
 <div class="my-5 space-y-4 rounded-lg border border-gray-200 bg-white p-5 shadow-md">
  <p><a href={base + '/'}>{$t("Practice")}</a>{" " + $t("– Choose a section and practise with 25, 100 or 200 randomly selected questions.")}</p>
  <p><a href={base + '/fragen'}>{$t("Questions")}</a>{" " + $t("– Browse the catalogue or choose a topic from the sidebar. The first answer is always correct here.")}</p>
  <p><a href={base + '/pruefung'}>{$t("Exam")}</a>{" " + $t("– Take a timed mock exam. You need 19 out of 25 correct answers in each section to pass.")}</p>
 </div>
 <p>{$t("Translations are machine-generated study aids. Refer to the German text for the original wording.")}</p>
 <details>
  <summary>{$t("Licence classes and exam sections")}</summary>
  <p>{$t("V covers regulations and B covers operating procedures. N, E and A are technical sections. For an upgrade, you only take the additional technical sections.")}</p>
  <ul>{#each exams as exam}
   <li><a href={base + '/pruefung?exam=' + exam.key}>{exam.key.length === 1 ? $t("Class") : $t("Upgrade")} {exam.label}</a>
   <span>{exam.sections.split('').join(', ')}</span><span>{exam.sections.length * 25} {$t("questions")}</span></li>
  {/each}</ul>
 </details>
 <details>
  <summary>{$t("Time limits and results")}</summary>
  <p>{$t("Once you start the exam, you have 45 minutes per section, or 60 minutes for Technical A. Use the arrows to revisit questions and change answers.")}</p>
  <p>{$t("Choose the red cross to submit a section or quit the exam. Each section is submitted automatically when time runs out.")}</p>
  <p>{$t("After the final section, expand each result to see the solutions. “Retry mistakes” covers incorrect and skipped questions.")}</p>
 </details>
 <details>
  <summary>{$t("Using the app offline")}</summary>
  <p>{$t("Open Funkfragen online and wait for the content to load. Select your language while online to load translations. Reconnect for updates.")}</p>
  <p><strong>{$t("Phone")}</strong>{" " + $t("– Choose “Add to Home Screen” in your browser and open the app once while online.")}</p>
  <p><strong>{$t("Computer")}</strong>{" " + $t("– Click the install icon in Chrome’s address bar.")}</p>
 </details>
 <details>
  <summary>{$t("Question bank and study aids")}</summary>
  <p>{$t("The questions come from the") + " "}<a href="https://www.bundesnetzagentur.de/amateurfunk">{$t("Federal Network Agency")}</a>{" " + $t("catalogue (third edition, March 2024), under the") + " "}<a href="https://www.govdata.de/dl-de/by-2-0">{$t("Data Licence Germany – Attribution 2.0")}</a>{$t(". Translations have been added.")}</p>
  <p>{$t("The official exam may use different wording. Answer order is randomised.")}</p>
  <p>{$t("A formula sheet is provided for technical sections. You may bring a non-programmable calculator without text storage.")}</p>
  <p><a href="https://www.darc.de/einsteiger/amateurfunkausbildung/#c37989">DARC</a>{" " + $t("explains the exam process. Find lessons at") + " "}<a href="https://www.50ohm.de/">50Ohm.de</a>.</p>
 </details>
 <section>
  <h2 class="py-4 font-semibold">{$t("About Funkfragen and privacy")}</h2>
  <p>{$t("Funkfragen is an independent open-source project by") + " "}<a href="https://www.linkedin.com/in/gw10/">Puneet P.</a>{" " + $t("The") + " "}<a href="https://github.com/gruenwelt/af-fragen">{$t("source code")}</a>{" " + $t("is available on GitHub.")}</p>
  <p>{$t("Thanks to") + " "}<a href="https://www.afup.a36.de/">Junghard, DF1IAV</a>{" " + $t("and") + " "}<a href="https://www.youtube.com/@ArthurKonze">Arthur Konze</a>{" " + $t("for their suggestions.")}</p>
  <p>{$t("Funkfragen uses Umami Analytics for anonymous, cookie-free usage statistics.")}</p>
  <p>{$t("Funkfragen is independent of the Federal Network Agency and DARC. We cannot guarantee that the information is accurate, complete or up to date. Use it at your own risk.")}</p>
 </section>
</article>
{:else}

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

{/if}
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
