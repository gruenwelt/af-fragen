
<script lang="ts">
import { exams } from '$lib/exams';
import SeoHead from '$lib/components/SeoHead.svelte';
	import { onMount } from 'svelte';
	import { browser } from '$app/environment';
	import { isMobile } from '$lib/stores/device';
	import { page } from '$app/stores';
	import { derived } from 'svelte/store';

	const showNoIndex = derived(page, ($page) => {
	  // Avoid accessing searchParams during prerendering
	  if (!browser) return false;
	  return $page.url.searchParams.has('class');
	});

	let headerReady = false;

onMount(() => {
	if (browser) {
		requestAnimationFrame(() => {
			headerReady = true;
		});
	}
});

	// Get current path and base
	let currentPath = '';
	let base = '';
	$: if (browser) {
		currentPath = window.location.pathname;
		base = '';
	}

	// Reactive statement for isInfoPage
	$: isInfoPage = browser && currentPath === base + '/info';
</script>

<SeoHead />

<div
	lang="de"
	class="space-y-6 pt-8 max-w-2xl mx-auto break-words hyphens-auto text-justify"
	class:pr-1={$isMobile}
	class:p-1={$isMobile}
	style="scrollbar-width: none; -ms-overflow-style: none;"
	on:wheel|passive
>
	{#if headerReady}
	<p>
		Prüfungsfragen zum Erwerb von Amateurfunkprüfungsbescheinigungen<br>
		3. Auflage, März 2024
	</p>
	<p>
	<strong>Offline-Nutzung der Web-App</strong>
	</p>
	<p>
	<u>Handy:</u><br>
		1. Website im Browser öffnen<br>
		2. „Zum Home-Bildschirm hinzufügen“<br>
		3. App von dort öffnen, online bleiben<br>
		4. „Los geht’s“ starten, „Prüfung“, „Fragen“ und „Info“ öffnen
	</p>
	<p>
	<u>Desktop (Chrome):</u><br>
		1. Website im Browser öffnen<br>
		2. Auf Installationssymbol in Adressleiste klicken<br>
	</p>
	<p>
		Danach ist die App offline nutzbar. Änderungen erfordern Internet.
	</p>

	<p>
	  <strong>Funktionalität der App</strong>
	</p>
	<p>
		Unter „Üben“ und „Fragen“ wählen Sie oben einen Prüfungsteil aus. V steht für Vorschriften,
		B für betriebliche Kenntnisse und N, E oder A für den jeweiligen Technikteil.
	</p>
	<p>
		<strong>Üben</strong><br>
		Wählen Sie 25, 100 oder 200 Fragen und starten Sie mit „Los geht’s“. Die App mischt die
		Fragen und die Antwortmöglichkeiten. Während der Übung bleibt der gewählte Prüfungsteil
		festgelegt. Wenn Sie zu einem anderen Bereich der App wechseln, bleibt Ihr Übungsstand erhalten.
	</p>

	<section class="space-y-3 text-left">
		<h2><strong>Prüfung simulieren</strong></h2>
		<p>
			Wählen Sie unter „Prüfung“ eine Klasse oder eine Zusatzprüfung aus. Mit den folgenden
			Links gelangen Sie direkt zur jeweiligen Auswahl. Die Zeit läuft erst ab „Prüfung starten“.
		</p>
		<ul class="space-y-1">
			{#each exams as exam}
				<li>
					<a href={base + '/pruefung?exam=' + exam.key} class="underline hover:text-[color:var(--color-theme-1)]">
						{exam.key.length === 1 ? 'Klasse' : 'Zusatzprüfung'} {exam.label}</a>
					– {exam.sections.split('').join(', ')} ({exam.sections.length * 25} Fragen)
				</li>
			{/each}
		</ul>
		<p>
			Für jeden Teil haben Sie 45 Minuten Zeit, für Technik A 60 Minuten. Mit den Pfeilen
			können Sie innerhalb eines Teils zurückblättern und Antworten ändern. Über das rote
			Kreuz können Sie den Teil vorzeitig abgeben oder die gesamte Prüfung abbrechen.
			Bei Ablauf der Zeit wird der aktuelle Teil automatisch abgegeben.
		</p>
		<p>
			<strong>Auswertung</strong><br>
			Zum Bestehen brauchen Sie <strong>in jedem Teil mindestens 19 von 25</strong> richtigen
			Antworten. Nach dem letzten Teil können Sie die Ergebnisse aufklappen und die Lösungen
			ansehen. Mit „Fehler wiederholen“ bearbeiten Sie nur falsch beantwortete und ausgelassene
			Fragen erneut. Richtige Antworten bleiben erhalten. „Beenden“ führt zurück zur Auswahl.
		</p>
	</section>

	<p>
	  Der Abschnitt „Fragen“ listet alle Fragen des gewählten Prüfungsteils vollständig auf. Über die linke Seitenleiste kann zusätzlich navigiert werden – beim Klick wird automatisch zur ersten Frage der jeweiligen Gruppe gescrollt. Wie in den Originaldaten angegeben, ist hier stets die erste Antwort (oben oder oben-links) die richtige.<br><br>

	  Die App funktioniert auch recht zuverlässig mit der integrierten Übersetzungsfunktion des Safari-Browsers.
	</p>

	<p>
	  <strong>Prüfungsaufbau und Lizenzklassen</strong>
	</p>
	<p>
	  Informationen zum Ablauf der Amateurfunkprüfung sowie zu den verschiedenen Lizenzklassen finden Sie auf der Website des Deutschen Amateur-Radio-Clubs (DARC): 
	  <a href="https://www.darc.de/einsteiger/amateurfunkausbildung/#c37989" target="_blank" rel="noopener noreferrer" class="underline hover:text-[color:var(--color-theme-1)]">
	    Amateurfunkausbildung – DARC
	  </a>.
	</p>
	<p>
	  <strong>Prüfungsdauer je Prüfungsteil</strong>
	</p>
	<p>
	  Vorschriften (Prüfungsteil V) – 25 Fragen, max. Prüfungsdauer 45 Minuten<br>
	  Betriebliche Kenntnisse (Prüfungsteil B) – 25 Fragen, max. Prüfungsdauer 45 Minuten<br>
	  Technik für Klasse N (Prüfungsteil N) – 25 Fragen, max. Prüfungsdauer 45 Minuten<br>
	  Technik für Klasse E (Prüfungsteil E) – 25 Fragen, max. Prüfungsdauer 45 Minuten<br>
	  Technik für Klasse A (Prüfungsteil A) – 25 Fragen, max. Prüfungsdauer 60 Minuten
	</p>

	<p>
	  <strong>Daten</strong>
	</p>
	<p>
		Die Prüfungsfragen werden in maschinenlesbarer Form von der<br>
		Bundesnetzagentur für Elektrizität, Gas, Telekommunikation, Post und Eisenbahnen,<br>
		Tulpenfeld 4, 53113 Bonn<br>
		unter der
		<a href="https://www.govdata.de/dl-de/by-2-0" target="_blank" rel="noopener noreferrer" class="underline hover:text-[color:var(--color-theme-1)]">Datenlizenz DL-DE->BY-2.0</a>
		bereitgestellt.<br><br>

		Dieser Fragen- und Antwortenkatalog veranschaulicht Prüfungsinhalte und Anforderungen in den Prüfungsteilen „Betriebliche Kenntnisse“, „Kenntnisse von Vorschriften“ und „Technische Kenntnisse“ die bei Prüfungen zum Erwerb von Amateurfunkzeugnissen der Klassen A, E und N ab dem 24. Juni 2024 gefordert werden. Die Prüfungsinhalte und Anforderungen berücksichtigen die CEPT-Empfehlung T/R 61-02, den ERC-Report 32, den ECC-Report 89 sowie weitergehende Anforderungen, die sich unter anderem aus dem Amateurfunkgesetz (AFuG) und der ab dem 23. Juni 2024 gültigen Amateurfunkverordnung (AFuV) ergeben.<br><br>

		Dieser Fragenkatalog ersetzt für Prüfungen ab dem 24. Juni 2024 die bisherigen von der Regulierungsbehörde bzw. der Bundesnetzagentur veröffentlichten Fragenkataloge und Einzelheiten aus der 1. Auflage (Oktober 2006) sowie der 2. Auflage (Dezember 2023).<br><br>

		Für den Erwerb eines Amateurfunkzeugnisses müssen die Prüfungsteile „Technische Kenntnisse“, „Betriebliche Kenntnisse“ und „Kenntnisse von Vorschriften“ erfolgreich abgelegt werden. Die Inhalte und Anforderungen der Prüfungsteile für die Klassen N, E und A unterscheiden sich nur beim Prüfungsteil „Technische Kenntnisse“. Der Aufstieg von den Klassen N und E zu einer höheren Klasse ist mit einer Zusatzprüfung möglich, die nur aus dem bzw. den Prüfungsteil(en) „Technische Kenntnisse“ besteht.<br><br>
		
		Die Inhalte und Anforderungen der Prüfungsteile sind in dem nachfolgendem Fragenund Antwortenkatalog veranschaulicht. Eventuelle künftige Änderungen werden mindestens drei Monate vor ihrer Anwendung bekannt gemacht. Der Fragen- und Antwortenkatalog beinhaltet die folgenden Teile:
	</p>
		<ul class="list-disc pl-4 space-y-1">
		<li>Prüfungsfragen im Prüfungsteil „Betriebliche Kenntnisse“ bei Prüfungen zum Erwerb von Amateurfunkzeugnissen der Klassen N, E und A,</li>
		<li>Prüfungsfragen im Prüfungsteil „Kenntnisse von Vorschriften“ bei Prüfungen zum Erwerb von Amateurfunkzeugnissen der Klassen N, E und A,</li>
		<li>Prüfungsfragen im Prüfungsteil „Technische Kenntnisse“ bei Prüfungen zum Erwerb von Amateurfunkzeugnissen der Klassen N, E und A,</li>
		<li>Weitere Prüfungsfragen im Prüfungsteil „Technische Kenntnisse“ bei Prüfungen zum Erwerb von Amateurfunkzeugnissen der Klassen E und A,</li>
		<li>Weitere Prüfungsfragen im Prüfungsteil „Technische Kenntnisse“ bei Prüfungen zum Erwerb von Amateurfunkzeugnissen der Klasse A.</li>
		</ul><br>
	<p>
		Bei den Prüfungen müssen nicht ausschließlich Fragen und Antworten aus dem hier vorliegenden Katalog verwendet werden. Es können auch andere Fragen und Antworten verwendet werden, die sich inhaltlich an den Fragen des betreffenden Katalogs orientieren.<br><br>

		Die richtige Antwort bei jeder Frage ist im nachfolgenden Katalog immer die Antwort A. Die Antworten B, C und D sind falsche oder teilweise falsche Antworten. In den Prüfungsbögen werden die Antworten in zufälliger Reihenfolge angeordnet. Bei der Prüfung ist im Antwortbogen die als richtig angesehene Antwort anzukreuzen.<br><br>

		Bei der Prüfung wird im Prüfungsteil „Technische Kenntnisse“ eine Formelsammlung zur Verfügung gestellt. Die Formelsammlung entspricht der als Anhang enthaltenen Formelsammlung und kann auch erforderliche Korrekturen und Ergänzungen enthalten. Andere Formelsammlungen dürfen bei der Prüfung nicht benutzt werden. Weiterhin sind bei der Prüfung im Teil „Technische Kenntnisse“ als Hilfsmittel eigene nicht programmierbare Taschenrechner ohne Textspeicher zulässig.<br><br>

		Der Fragenkatalog ist ein Hilfsmittel zur Vorbereitung auf die Amateurfunkprüfung. Er kann jedoch nicht Lehr- und Unterrichtsmaterialien oder die Vielseitigkeit der Fachliteratur ersetzen.<br><br>

		Weitere Informationen, Regelungen sowie Links zu den Gesetzen und Verordnungen zum Thema Amateurfunk sowie zur Durchführung der Amateurfunkprüfungen und zur Prüfungsvorbereitung finden Sie online unter bundesnetzagentur.de/amateurfunk.<br><br>

		Die Fragen wurden mit großer Unterstützung durch den Runden Tisch Amateurfunk und dessen Mitgliedsverbänden sowie mit viel Engagement einzelner Funkamateure und Beschäftigten der Bundesnetzagentur erstellt. Wir danken allen, auch allen Hinweisgebern zu Korrekturen der 2. Auflage, die damit zu der Erstellung dieser 3. Auflage beigetragen haben. Ein besonderer Dank gilt erneut Dr. Matthias Jung und Björn Swierczek vom DARC e.V., die auf Seiten der Verbände die Überarbeitung des Fragenkatalogs federführend koordiniert und besonders tatkräftig zur Überarbeitung der Prüfungsfragen beigetragen haben.<br><br>
  	</p>

	<p>
	  <strong>Über die App</strong>
	</p>
	<p>
		Diese Web-App wurde von <a href="https://www.linkedin.com/in/gw10/" target="_blank" rel="noopener noreferrer" class="underline hover:text-[color:var(--color-theme-1)]">Puneet P.</a> entworfen und entwickelt, unter Verwendung des SvelteKit App Framework. Als Open-Source-Projekt kann der vollständige Code auf <a href="https://github.com/gruenwelt" target="_blank" rel="noopener noreferrer" class="underline hover:text-[color:var(--color-theme-1)]">GitHub</a> gefunden werden.<br><br>
		
		Svelte bietet eine besonders hohe Performance, geringe Ladezeiten und eine einfache, reaktive Programmierweise ohne unnötigen Overhead.
	</p>
    <p>
	  <strong>Besonderer Dank</strong>
	</p>
	<p>
	  Vielen Dank an <a href="https://www.afup.a36.de/" target="_blank" rel="noopener noreferrer" class="underline hover:text-[color:var(--color-theme-1)]">Junghard, DF1IAV</a> und <a href="https://www.youtube.com/@ArthurKonze" target="_blank" rel="noopener noreferrer" class="underline hover:text-[color:var(--color-theme-1)]">Arthur Konze</a> für seine hilfreichen Hinweise und Anregungen zur Verbesserung der App.
	</p>



	<p><strong>Ressourcen</strong></p>
	<p>
    Zur ergänzenden Prüfungsvorbereitung empfehlen wir das Lernangebot auf <a href="https://www.50ohm.de/" target="_blank" rel="noopener noreferrer" class="underline hover:text-[color:var(--color-theme-1)]">50Ohm.de</a> (ein Angebot des <a href="https://www.darc.de/home/" target="_blank" rel="noopener noreferrer" class="underline hover:text-[color:var(--color-theme-1)]">Deutschen Amateur-Radio-Clubs e. V.</a>).
  </p>

	<p>&nbsp;</p>

	<p class="text-sm text-gray-600">
	  <strong>Rechtliche Hinweise / Disclaimer</strong>
	</p>
	<p class="text-sm text-gray-600">
		Datenschutz:<br>
		  Diese Web-App speichert oder sammelt keinerlei personenbezogene Daten. Zur Verbesserung des Angebots werden mit Umami Analytics lediglich anonyme Nutzungsstatistiken erhoben, ohne Cookies oder Tracking personenbezogener Aktivitäten.
	</p>

	<p class="text-sm text-gray-600">
		Unabhängigkeit:<br>
		Diese Web-App steht in keinerlei Verbindung zu Dritten – insbesondere nicht zur Bundesnetzagentur für Elektrizität, Gas, Telekommunikation, Post und Eisenbahnen, zu 50Ohm.de, zum Deutschen Amateur-Radio-Club e. V. (DARC), zu Svelte, GitHub oder sonstigen genannten oder verwendeten Organisationen, Diensten oder Marken. Alle Referenzen dienen ausschließlich informativen oder funktionalen Zwecken.
	</p>

	<p class="text-sm text-gray-600">
		Haftungsausschluss:<br>
		Alle Inhalte dieser Web-App wurden mit größter Sorgfalt erstellt. Es wird jedoch keine Gewähr für deren Richtigkeit, Vollständigkeit oder Aktualität übernommen. Die Nutzung der Inhalte erfolgt auf eigene Verantwortung.
	</p>

	<div class="h-20"></div>

	{/if}
</div>

<style>
	div::-webkit-scrollbar {
		display: none;
	}
	:global(.dark) .text-gray-600 {
		color: #ccc;
	}
</style>
