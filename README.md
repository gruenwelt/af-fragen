# amateurfunk-fragenkatalog

Prüfungsfragen zum Erwerb von Amateurfunkprüfungsbescheinigungen

## 🛠️ Lokale Installation

### Voraussetzungen

- [Node.js](https://nodejs.org/) (Version 24)
- [Git](https://git-scm.com/)
- `pdftoppm` aus Poppler (poppler-utils) wird für das PDF-zu-Bilder-Skript benötigt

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
npm run dev -- --host 0.0.0.0
```

> Die Anwendung ist dann erreichbar unter: [http://localhost:5173](http://localhost:5173)

### Weitere Befehle

1. **Build für Produktion erzeugen:**

```bash
npm run build
```

Die PDF-Bilder liegen im Repository. Nach Änderungen an der PDF mit Poppler und ImageMagick `npm run generate-pdf` ausführen und die aktualisierten Bilder mit dem Manifest einchecken.

2. **Generierte Seite lokal ansehen (nach Build):**

```bash
npm run preview -- --host 0.0.0.0
```

3. **GitHub Pages vorbereiten**

`npm run deploy` prüft den Build und ersetzt den generierten Ordner `docs/`. Nur `CNAME` wird übernommen. Dauerhafte Dateien gehören nach `static/`. Erst ein Push von `docs/` auf `main` veröffentlicht die Seite. Der CI-Test veröffentlicht nichts.

### Einstellungen am Cloudflare-Proxy

- HTTPS zum Ursprung mit gültigem Zertifikat prüfen und „Full (strict)“ verwenden. Dann „Always Use HTTPS“ aktivieren. Vor HSTS die Weiterleitung und die Zertifikatserneuerung prüfen.
- Für HTML-Antworten `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` und `Permissions-Policy: camera=(), microphone=(), geolocation=()` setzen.
- Nur für `/_app/immutable/*` mit Status 200 den Header `Cache-Control: public, max-age=31536000, immutable` setzen. HTML und `/sw.js` bei jedem Abruf revalidieren. Nach einer Veröffentlichung zuerst die HTML-Seiten und danach den Service Worker im Proxy aktualisieren.
