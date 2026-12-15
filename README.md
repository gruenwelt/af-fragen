# Funkfragen – für die Amateurfunkprüfung lernen

Mit [Funkfragen](https://funkfragen.de/) bereiten Sie sich kostenlos auf die deutsche Amateurfunkprüfung der Klassen N, E und A vor. Sie können einzelne Themen nachschlagen, zufällige Fragen üben oder eine Prüfung mit Zeitlimit simulieren.

Der deutsche Fragenkatalog ist die Grundlage. Übersetzungen in elf weitere Sprachen helfen beim Lernen. Die Prüfungshilfen lassen sich auf Deutsch und Englisch öffnen.

## Optionales Audio auf Deutsch und Englisch

**Sie können die App vollständig ohne Ton nutzen.** Im Fragenkatalog stehen zusätzlich synthetisch erzeugte Aufnahmen auf Deutsch und Englisch zur Verfügung. Jede Aufnahme enthält die Frage und die richtige Antwort. Die falschen Antwortmöglichkeiten bleiben zum Nachlesen sichtbar.

- **Einzeln anhören** – Drücken Sie bei einer Frage auf ▶.
- **Fortlaufend hören** – Über das Kopfhörersymbol starten Sie ab der gewählten Frage. Die App liest die Themenüberschriften vor und scrollt zur aktuellen Frage. Sie können jederzeit pausieren.
- **Sprache wechseln** – Im [englischen Fragenkatalog](https://funkfragen.de/en/fragen) wählen Sie mit **EN** oder **DE** die Audiosprache, während die Übersetzung sichtbar bleibt. In den übrigen Sprachversionen hören Sie die deutsche Aufnahme.

Hörprobe zur Frage VA104 auf [Deutsch](https://audio.funkfragen.de/study/de/VA104-de.mp3) und [Englisch](https://audio.funkfragen.de/study/en/VA104-en.mp3).

## Streaming und Offline-Audio

Die MP3-Dateien liegen in Cloudflare R2 und werden bei Bedarf über `audio.funkfragen.de` abgerufen. Über den Downloadpfeil bei einer Frage können Sie eine Aufnahme oder alle Aufnahmen der ausgewählten Sprache (rund 95 MB) für die Offline-Wiedergabe speichern. Die Aufnahmen bleiben im jeweiligen Browser oder in der installierten App. Beim Löschen der Websitedaten gehen sie verloren.

Für die lokale Entwicklung ist kein R2-Zugang erforderlich. Die App verwendet dieselben öffentlichen Audiodateien wie die Website. Wer eigene Aufnahmen bereitstellt, verwendet folgende Pfade im Bucket.

| Inhalt | Deutsch | Englisch |
| --- | --- | --- |
| Frage und richtige Antwort | `study/de/VA104-de.mp3` | `study/en/VA104-en.mp3` |
| Themenüberschrift | `titles/de/thorsten/<clip>.mp3` | `titles/en/heart/<clip>.mp3` |

Ersetzen Sie `VA104` durch die jeweilige Fragenummer. Die Kennungen für `<clip>` stehen in [titleAudio.json](src/lib/data/titleAudio.json). Änderungen an den Textübersetzungen aktualisieren die Aufnahmen nicht automatisch. Bei inhaltlichen Korrekturen müssen Sie die betroffenen MP3-Dateien separat neu erzeugen und in R2 hochladen.

Für aktualisierte Offline-Pakete vor dem Build `node scripts/audio-packs.js /pfad/zur/r2-kopie` ausführen. Die Kopie muss die Ordner `study/` und `titles/` enthalten. Die Pakete unter `docs/offline-audio/` werden über GitHub Pages bereitgestellt. Die App lädt die Audiodaten nur auf Wunsch herunter.

## 🛠️ Lokale Installation

### Voraussetzungen

- [Node.js](https://nodejs.org/) (Version 24)
- [Git](https://git-scm.com/)
- Nur zum Erzeugen neuer PDF-Bilder werden Poppler (`pdftoppm`) und ImageMagick benötigt

### Schritte

1. **Repository klonen**

```bash
git clone https://github.com/gruenwelt/af-fragen.git
cd af-fragen
```

2. **Abhängigkeiten installieren**

```bash
npm ci
```

3. **Lokalen Entwicklungsserver starten**

```bash
npm run dev
```

Die App läuft standardmäßig auf [http://localhost:5173](http://localhost:5173).

### Weitere Befehle

1. **Code prüfen und Produktionsversion erstellen**

```bash
npm run check
npm run build
```

Die PDF-Bilder liegen im Repository. Nach Änderungen an der PDF mit Poppler und ImageMagick `npm run generate-pdf` ausführen und die aktualisierten Bilder mit dem Manifest einchecken.

2. **Produktionsversion lokal ansehen**

```bash
npm run preview
```

3. **GitHub Pages vorbereiten**

`npm run deploy` prüft den Build und ersetzt den generierten Ordner `docs/`. Die Domain in `CNAME` bleibt erhalten. Wenn neue Offline-Pakete fehlen, übernimmt das Skript die bisherigen Pakete. Dauerhafte Dateien gehören nach `static/`. Erst ein Push von `docs/` auf `main` veröffentlicht die Seite. Der CI-Test veröffentlicht nichts.

### Optionale Einstellungen bei aktiviertem Cloudflare-Proxy

- HTTPS zum Ursprung mit gültigem Zertifikat prüfen und „Full (strict)“ verwenden. Dann „Always Use HTTPS“ aktivieren. Vor HSTS die Weiterleitung und die Zertifikatserneuerung prüfen.
- Für HTML-Antworten `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` und `Permissions-Policy: camera=(), microphone=(), geolocation=()` setzen.
- Nur für `/_app/immutable/*` mit Status 200 den Header `Cache-Control: public, max-age=31536000, immutable` setzen. HTML und `/sw.js` bei jedem Abruf revalidieren. Nach einer Veröffentlichung zuerst die HTML-Seiten und danach den Service Worker im Proxy aktualisieren.

## Übersetzungen und Quellen

### Fragenkatalog und Textübersetzungen

Die Fragen stammen aus dem deutschen Fragenkatalog der [Bundesnetzagentur](https://www.bundesnetzagentur.de/amateurfunk) (3. Auflage, März 2024). Es gilt die [Datenlizenz Deutschland – Namensnennung 2.0](https://www.govdata.de/dl-de/by-2-0). Funkfragen ergänzt den Katalog um Übersetzungen und optionale Hörfassungen. Beide dienen als Lernhilfen. Bei Abweichungen ist der deutsche Originaltext maßgeblich.

Die englische Fassung bildet die Grundlage für zehn weitere Übersetzungen. Dafür kamen lokale Modelle aus dem [Modellverzeichnis von Argos Translate](https://github.com/argosopentech/argospm-index) zum Einsatz. Die Texte wurden teilweise von Hand korrigiert.

- **Arabisch, Italienisch, Russisch, Spanisch, Türkisch und Ukrainisch** – [Argos Translate](https://github.com/argosopentech/argos-translate).
- **Französisch, Polnisch, Rumänisch und vereinfachtes Chinesisch** – [OPUS-MT](https://github.com/Helsinki-NLP/Opus-MT) von Jörg Tiedemann und Santhosh Thottingal ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).

### Stimmen der optionalen Hörfassungen

Vielen Dank an die Teams von [Piper](https://huggingface.co/rhasspy/piper-voices) und [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) für die Sprachmodelle und Stimmen. Die Aufnahmen wurden lokal erzeugt.

| Sprache | Sprachmodell | Frage und richtige Antwort | Themenüberschrift |
| --- | --- | --- | --- |
| Deutsch | Piper | Kerstin | Thorsten |
| Englisch | Kokoro | Alice (`bf_alice`) | Heart (`af_heart`) |

### Übersetzungen korrigieren

In `src/lib/data/questions-*.json` steht pro Fragenummer zuerst die Frage, dann
folgen die Antworten A bis D in Originalreihenfolge. Ein leerer Eintrag steht für
eine unveränderte Antwort, etwa eine Formel oder Abbildung. Beim Korrigieren
nur HTML-geschützten Text und das vorhandene KaTeX-Markup verwenden.
