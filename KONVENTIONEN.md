# Konventionen für LexoTerm-Oberflächen

Diese Regeln gelten für alle Werkzeuge (`pdl-lt-*`) und Register-Oberflächen (`pdl-register-*`).
Sie gehen den beiden Handoffs vor: Wo `design_handoff_tools/` oder `design_handoff_register/`
etwas anderes zeigen, gilt dieses Dokument.

**Pflege:** Wird in einem Tool eine Oberflächen-Konvention geändert oder neu eingeführt, kommt
sie hierher zurück (Dokument, Prototyp, `assets/`), damit neue Tools vom richtigen Stand ausgehen.

## 1 · Statuszeile

- **Links:** Zustand des Werkzeugs, z.B. Datenquelle, Verbindungen (mit farbigem Punkt),
  letzter Lauf, Anzahl Einträge.
- **Rechts außen:** die Versionsnummer als `v1.2.3`, abgesetzt durch eine Trennlinie.
- **Kein Hinweis auf `Strg+K`** in der Statuszeile (entschieden 2026-12-17): Das Kürzel steht nur
  im Befehlsfeld im Header (§6).
- **Keine Angaben ohne Informationswert**, z.B. „UTF-8“.
- **Nichts bricht um** (Statuszeile, Header, Aktionsleisten unter dem Ergebnis): Einträge mit
  `white-space: nowrap`. Wird es eng, kürzt der längste Eintrag (meist der Datenpfad) mit
  Auslassungspunkten und zeigt den vollen Text im Tooltip.
- Ein **Sprachkürzel** („DE“) steht nur da, wenn sich die Sprache umschalten lässt. Dann ist es klickbar.
- **Gerüst aus dem Paket** (seit v0.7.0): `StatusBar` (32 px, `version`, rechte Gruppe `end`) mit
  `StatusItem` (`tone` = `ok`/`warn`/`err`/`off` für den Punkt, `label` für den gedämpften Schlüssel,
  `shrink` für den Eintrag, der kürzen darf, `onClick` macht ihn zum Knopf). Die Tools liefern nur
  die Einträge. Die Mobil-Ansicht (§20) nimmt dasselbe Gerüst mit `height={34}`.

## 2 · Versionsnummer

Es gibt genau **eine Quelle**: `package.json` (Frontend) bzw. `pyproject.toml` (Python).
Die Nummer wird nie im Code hartkodiert.

```ts
// vite.config.ts
import pkg from "./package.json" with { type: "json" };
export default defineConfig({ define: { __APP_VERSION__: JSON.stringify(pkg.version) } });

// src/vite-env.d.ts
declare const __APP_VERSION__: string;
```

Angezeigt wird sie als `v{__APP_VERSION__}` rechts außen in der Statuszeile (§1).

Python-Backends lesen die Nummer mit `importlib.metadata.version("<paketname>")`. Bei Bedarf
liefern sie sie über die API aus. Werden Register-Oberflächen generiert, schreibt der Generator
die Nummer aus `pyproject.toml` in die Seite: `pdl_registerfunktionen.frontend.project_version()`.
Frontend und Backend eines Tools tragen dieselbe Nummer.

## 3 · Icons

- **Alle Icons stammen aus [lucide](https://lucide.dev)** (ISC-Lizenz). Selbst gezeichnete Icons sind nicht erlaubt.
  - React: `Icon` aus dem Paket `@pdl-lex/design` (Quelle [`src/icons.tsx`](src/icons.tsx)):
    `<Icon name="search" />` bildet die Handoff-Namen auf lucide ab. Ein Icon für alle kommt
    in `ICONS` dazu; ein Icon nur für ein Tool geht direkt: `<Icon icon={Spline} />`.
    Ohne das Paket (z. B. adlorg mit Mantine): `import { Search } from "lucide-react"`.
  - Generierte Seiten (Register): Platzhalter `<svg data-icon="search"></svg>`, eingesetzt von
    `pdl_registerfunktionen.frontend.inline_icons()`. Die SVGs holt `fetch_vendor` einmalig
    aus `lucide-static` nach `assets/vendor/lucide/`.
- Größe 14–16 px in Leisten und Buttons, `strokeWidth` 2 (lucide-Standard), Farbe `currentColor`.
- **Ausnahme:** SVG-Zeichenflächen wie Graphen, Diagramme, Sparkbars und Overlays auf Scans.
  Das sind Inhalte, keine Icons.

Die Prototypen und `src/icons.tsx` verwenden die Namen des Handoffs. Sie zeigen auf diese
lucide-Icons (weitere stehen in `src/icons.tsx`, z.B. `warn` → `triangle-alert`, `api` → `code-xml`,
`center` → `square-square` für „Zentrieren/Einpassen“, `copy` → `copy`):

| Prototyp | lucide | Prototyp | lucide | Prototyp | lucide |
|---|---|---|---|---|---|
| search | `search` | settings | `settings` | sparkle | `sparkle` |
| chevron | `chevron-right` | grid | `layout-grid` | pin | `pin` |
| chevDown | `chevron-down` | table | `table` | panelL | `panel-left` |
| plus | `plus` | file | `file` | panelR | `panel-right` |
| x | `x` | folder | `folder` | panelB | `panel-bottom` |
| check | `check` | book | `book-open` | panelT | `panel-top` |
| download | `download` | flask | `flask-conical` | layers | `layers` |
| upload | `upload` | command | `command` | menu | `menu` |
| play | `play` | bolt | `zap` | chart | `chart-column` |
| filter | `funnel` | refresh | `refresh-cw` | dot | `dot` |
| sun | `sun` | moon | `moon` | diamond | `diamond` |

## 4 · Logo und Favicon

- Logo: [`assets/lexoterm_logo.svg`](assets/lexoterm_logo.svg). Favicon: [`assets/favicon.ico`](assets/favicon.ico).
- Beide Dateien kommen nach `public/` (bzw. neben die `index.html`) und werden als Datei eingebunden,
  nicht nachgezeichnet und nicht als Data-URI:

  ```html
  <link rel="icon" href="/favicon.ico">
  <img src="/lexoterm_logo.svg" alt="LexoTerm" width="18" height="18">
  ```

  In React macht das `Logo` aus `@pdl-lex/design`. Register-Generatoren kopieren beide Dateien mit
  `pdl_registerfunktionen.frontend.copy_brand()` ins Bundle, `brand_head()` liefert den `<link>`.

## 5 · Schriften und externe Ressourcen

- Die Schriften sind Noto Sans (Oberfläche), Noto Sans Mono (Kennzahlen, Kürzel, Tastenbadges)
  und Noto Serif (Textinhalte).
- **Sie liegen lokal.** React-Tools binden `import '@pdl-lex/design/fonts.css'` ein. Das Paket
  hängt von `@fontsource-variable/noto-sans`, `…/noto-sans-mono` und `…/noto-serif` ab; seine
  `css/fonts.css` erzeugt [`tools/fonts-css.mjs`](tools/fonts-css.mjs) beim Paket-Build
  (alle Zeichenbereiche, Familiennamen wie in `tokens.css`). Vite kopiert die woff2-Dateien in den Build.

  Register-Seiten bekommen die Schriften über `pdl_registerfunktionen.frontend.copy_vendor()` nach
  `vendor/fonts/`.
- **Zur Laufzeit gibt es keine CDN-Aufrufe**: kein Google Fonts, kein unpkg/jsdelivr. Bibliotheken
  wie AG Grid liegen in `vendor/` oder kommen aus `node_modules`.
- Die Prototypen in diesem Repo laden React, Babel und die Schriften vom CDN. Sie sind nur zum
  Ansehen gedacht und kein Vorbild für den Code.

## 6 · Befehlspalette (Strg+K)

- Gilt für die Werkzeuge (`pdl-lt-*`). **Register-Oberflächen brauchen keine Befehlspalette**
  (entschieden 2026-12-16); dort fokussiert `Strg+F` die Suche.
- Jedes Werkzeug mit Oberfläche hat eine Befehlspalette, die sich mit `Strg+K` öffnet (macOS: `⌘K`)
  und mit `Esc` schließt.
- Sie enthält mindestens die Module bzw. Ansichten, die Hauptaktionen und die Einstellungen
  (Theme, Anordnung und Sprache, falls umschaltbar).
- Sie ist vollständig per Tastatur bedienbar: `↑`/`↓` wählen aus, `↵` führt aus.
- Das Badge im Header zeigt das Kürzel passend zum Betriebssystem und öffnet die Palette per Klick.
  Das ist der einzige sichtbare Hinweis auf `Strg+K` (nicht in der Statuszeile, §1).
- **Gerüst aus dem Paket** (seit v0.7.0): `CommandPalette` nach dem Prototyp (580 px, mittig oben,
  Gruppenköpfe in Mono-Versalien, aktiver Eintrag `--lt-bg-2` mit `↵`, Fußzeile mit Tastenlegende).
  Das Tool übergibt nur `commands` (`group`, `label`, `icon`, optional `hint` und `keywords`, `run`).
  Die Palette gruppiert, filtert, hält den markierten Eintrag in Sicht und schließt sich nach dem
  Ausführen selbst; `run` ruft kein `onClose` auf. Texte über `labels` (für englische Oberflächen).
- **Einheitliche Einträge für die Ansicht:** `workbenchCommands()` liefert Anordnung
  („Parameter links/rechts/oben“, die aktuelle mit ✓), „Navigation anheften/lösen“,
  „Parameter anheften/lösen“ und „Heller/Dunkler Modus“, in der Gruppe „Ansicht“. Gleiche
  Texte wie im `AppHeader` (§16). Hauptaktionen tragen ihr Tastenkürzel als `hint` (`kc('↵')`).
- `usePaletteHotkey(toggle)` bindet `Strg+K`/`⌘K`, für Tools ohne eigene Tastaturbehandlung.

## 7 · Gespeicherte Daten und Datenschutz

- Im Browser werden nur Einstellungen gespeichert (`localStorage`), z.B. Theme, Anordnung und
  Sprache. Die Schlüssel tragen ein Präfix pro Werkzeug (`<tool>.theme`, Kurzname wie im
  Repo-Namen: `dictgraph.theme`), nie ein gemeinsames wie `lt.theme` (siehe §13).
- Jedes Werkzeug, das Cookies (z.B. ein Session-Cookie beim Login) oder `localStorage` nutzt,
  nennt das im Datenschutzhinweis auf der Info-Seite.

## 8 · Info-Seite

Jedes Werkzeug hat eine Info-Seite mit demselben Aufbau (Vorlage: sgpredict). Der Inhalt kommt seit
v0.8.0 aus `InfoPage`; das Tool gibt nur seine eigenen Texte hinein. Die Reihenfolge ist fest:

1. **Über dieses Werkzeug:** Zweck in zwei bis drei Sätzen, darunter die Version (aus derselben
   Quelle wie die Statuszeile)
2. **Eigene Abschnitte** des Werkzeugs, z. B. „Daten & Modelle“, „Methoden“, „Literatur“
3. **Genutzte Software** mit Link zum Projekt
4. **Lizenz**, Code und Daten getrennt: Code und Dokumentation CC BY 4.0, © Wolfgang Huang, Bayerische
   Akademie der Wissenschaften; Daten und Modelle mit ihrer eigenen Lizenz; Link zum Quelltext
   (`https://github.com/pdl-lex/<repo>`)
5. **Konzeption & Programmierung** mit Link zum Projekt (<https://pdl.badw.de>), zugleich Kontakt
6. **Gespeicherte Daten** (§7)
7. **Impressum und Datenschutz** der BAdW

Titel der Seite und Menüeintrag heißen „Informationen“, die Adresse `/info` (§18). In der
Parameter-Spalte steht daneben die Karte „Kurzfassung“ (`InfoSummary`). Hinweise zur Bedienung gehören
in die Einführung; hier stehen sie nur, wenn ein Tool keine hat (adlorg).

Die Register haben dieselben Abschnitte in eigenem HTML; statt „Über dieses Werkzeug“ stehen dort Texte
zu Quelle und Erkennung, dazu ein Abschnitt „Idee“.

## 9 · Farben

- Farben kommen **nur aus den Tokens** (`var(--lt-…)` aus `tokens.css`). Hexwerte im Code sind ein
  Fehler, weil sie den dunklen Modus brechen. Ausnahme sind Exporte, die für sich allein stehen
  (SVG/PNG einer Zeichenfläche). Ergänzungen kommen in eine eigene CSS-Datei, `tokens.css` bleibt
  unverändert.
- **Blau (`--lt-info`, Linkfarben) ist für Klickbares reserviert.** Blaue Schrift liest man als Link.
  Nicht klickbare Labels, Kategorien und Typen bekommen eine andere Farbe. Ein blau dargestellter
  Verweis muss klickbar sein, bevorzugt, oder wird umgefärbt.
  Beispiel Register: Das Verweisziel und die Typ-Angabe „Verweis“ (in der Tabelle und als Badge
  in der Detailansicht) springen beide zum Ziel-Eintrag. Klickbare Verweise sind gestrichelt
  unterstrichen, beim Hover durchgezogen.

## 10 · Tabellen

- Tabellen werden immer mit **AG Grid** gebaut (`ag-grid-community`, in React mit `ag-grid-react`),
  nicht mit eigenen `<table>`-Komponenten.
- Sortieren, Spaltenfilter und eine Suche über alle Spalten gehören dazu.
- Das Theme kommt aus den Tokens: `themeQuartz.withParams({ … var(--lt-…) … })`. So wechselt es
  Hell und Dunkel automatisch.
- Vorlagen: `pdl-lt-sgpredict/frontend/src/design/grid.tsx`,
  `pdl-lt-ocrpipeline/frontend/src/components/DataTable.tsx`.

## 11 · Offen

- **Sprache:** Zweisprachig sind `pdl-lt-dictgraph` und `pdl-lt-stopword` (`i18n.ts`), die übrigen
  Oberflächen sind deutsch. Ob alle Englisch anbieten, ist noch nicht entschieden; der Sprachparameter
  ist überall vorgesehen (§18).
- **Gemeinsames Paket `@pdl-lex/design`** (seit v0.1.0): Die Tools binden es mit fester Version
  direkt aus GitHub ein, ohne npm-Registry, über das Tag-Archiv
  (`https://github.com/pdl-lex/pdl-lib-design/archive/refs/tags/vX.Y.Z.tar.gz`, nicht `github:…`). Umfang: `tokens.css`, `fonts.css`, `Icon`/`ICONS`/`Logo`,
  `useIsMobile`, `kc()`/`IS_MAC`, Logo und Favicon unter `assets/`. Nutzung siehe [README](README.md).
  Abweichungen bleiben möglich: eine eigene `tokens.local.css` nach `tokens.css`, die einzelne
  Variablen überschreibt; Icons nur für ein Tool über `<Icon icon={…} />`. Komponenten (`ui`, `widgets`, `overlay`),
  Kopfzeile (`AppHeader`, §16), Befehlspalette (§6) und Statuszeile (§1) kommen aus dem Paket;
  im Tool bleiben nur dessen Inhalte (Befehle, Einträge).
- **Abweichungen prüfen:** `node tools/check-drift.mjs` zeigt, wo die Kopien in den Tools von
  den Vorlagen abweichen und welche Tools bei Dateien ohne Vorlage (widgets, ui, StatusBar …)
  dieselbe Fassung haben. Die Zuordnung steht in `tools/drift.json`, gewollte Abweichungen
  mit Begründung unter `exceptions`. `--diff <tool> <datei> [<tool2>]` zeigt den Unterschied.

## 12 · Lizenz

- Jedes Repo hat eine `LICENSE`: Code und Dokumentation stehen unter **CC BY 4.0**, Urheber ist
  „Wolfgang Huang, Bayerische Akademie der Wissenschaften“. Vorlage ist `LICENSE` in diesem Repo.
- Unter „Nicht erfasst sind“ stehen Daten mit eigener Lizenz, das LexoTerm-Logo und mitgelieferte
  Fremdkomponenten.
- Fremdkomponenten, die im Repo liegen (`vendor/`, Schriften, Schemas, Modelle), stehen in
  `THIRD_PARTY.md`. Abhängigkeiten aus npm und PyPI gehören nicht dazu.
- Lizenzfeld `"license": "CC-BY-4.0"` in `package.json` und `license = "CC-BY-4.0"` in
  `pyproject.toml`, dazu ein Abschnitt „Lizenz“ im README.

## 13 · Layout: Navigation und Parameter-Spalte

Gilt für die Werkzeuge mit Workbench-Layout (Header, Rail, Parameter-Spalte, Ergebnis, Statuszeile),
nicht für die Register (§17).

- **Rail (Navigation, Icon-Menü):** standardmäßig **ausgeklappt und angepinnt** (248 px, mit Beschriftung).
  Der Pin-Knopf (`pin`) im Kopf der Rail löst sie: Dann schrumpft sie auf die Icon-Leiste (56 px) und
  klappt beim Überfahren mit der Maus als Overlay auf.
- **Parameter-Spalte (Konfigurator):** verhält sich genauso. Standard: **ausgeklappt und angepinnt**.
  Pin-Knopf im Spaltenkopf; gelöst schrumpft sie auf eine schmale Leiste mit Titel und klappt beim
  Überfahren als Overlay über dem Ergebnis auf. Bei der Anordnung „unten“ gilt dasselbe in der Höhe.
- **Unten in der Rail** stehen, durch eine Linie abgesetzt und immer in dieser Reihenfolge:
  **API-Referenz, Informationen, Einstellungen** (`RailFoot`, seit v0.8.0). Was ein Tool nicht hat,
  entfällt. Mobilmenü und Befehlspalette halten dieselbe Reihenfolge ein.
- **Keine Einträge ohne Funktion:** „Einstellungen“ steht nur in der Rail, wenn es eine Seite dazu gibt.
- **Beides geht auch ohne Maus** (seit v0.7.2, macht `PinnablePanel`): Antippen oder Anklicken klappt
  auf, ein Druck außerhalb schließt. Echte Schaltflächen und Verweise in der Icon-Leiste führen beim
  Antippen direkt aus, was sie sollen.
- **Hintergrund der Parameter-Spalte ist `--lt-bg-2`, auch eingeklappt:** `style={{ background:
  'var(--lt-bg-2)' }}` am `PinnablePanel`, nicht erst an den Kindern. Die schmale Leiste setzt sich
  so vom weißen Ergebnis ab.
- **Beide Zustände werden gemerkt** (`localStorage`: `<tool>.railPinned`, `<tool>.panePinned`), wie
  Theme und Anordnung (`<tool>.theme`, `<tool>.layout`). Beim ersten Besuch ist beides angepinnt.
  Das Präfix je Tool (§7) ist nötig, weil sich Tools auf demselben Host (lokal alle auf
  `localhost:5173`) den Speicher teilen: Mit gemeinsamen Schlüsseln (`lt.*`, bis 2026-12-18) startete
  ein Tool mit der Einstellung, die man zuletzt in einem anderen gewählt hatte.
- In der Befehlspalette (§6) gibt es dafür je einen Eintrag („Navigation anheften/lösen“,
  „Parameter anheften/lösen“, über `workbenchCommands()`).

## 14 · Schaltflächen und Verweise

- **Was eine Aktion auslöst, ist eine Schaltfläche:** mit Rand und Hintergrund. Auch kleine
  Aktionen im Fließtext oder in einer Zeile („als Basis“, „übernehmen“, „alle“, „zurücksetzen“,
  „Standard übernehmen“), nie als farbiger Text ohne Rahmen.
- **Ein Verweis führt woandershin** (andere Seite, anderer Datensatz, externe Adresse). Nur er
  sieht aus wie Text in Verweisfarbe.
- **Zwei Arten von Schaltflächen** (`@pdl-lex/design`):
  - `PrimaryButton`: grün gefüllt, für die **Hauptaktion** einer Fläche (Starten, Prüfen,
    Speichern). Je Fläche möglichst nur eine.
  - `GhostButton`: weiß mit Rand, für **Nebenaktionen**. Im Text, in Karten- und Tabellenzeilen
    klein (`size="sm"`, 26 px). Text in normaler Schriftfarbe, nicht in Verweisfarbe.
- **Ausnahmen:** Icon-Knöpfe in Leisten (Rail, Kopfzeile, Werkzeugleisten über einer Fläche) sind
  `IconButton` ohne Rand; ihre Beschriftung steht im `title`. Kopfzeilen aufklappbarer Abschnitte
  (Chevron + Titel) bleiben ohne Rand. Ein Download über `<a href download>` ist eine Aktion und
  sieht deshalb aus wie ein `GhostButton`.

## 15 · Lokal starten: `dev.py`

- **Jedes Repo mit Oberfläche hat im Root eine `dev.py`**, die alles startet, was man zum
  Ausprobieren braucht (meist Backend und Vite-Frontend): `python dev.py`. Strg+C beendet alle
  Dienste. Die Ausgaben stehen mit Präfix (`[api]`, `[web]`) in einem Terminal. Der Browser öffnet
  sich, sobald alle Ports antworten.
- **Optionen:** `python dev.py web` startet nur die genannten Dienste, `--no-browser` öffnet keinen
  Browser, `--setup` erzwingt `npm ci`. Ohne `--setup` läuft `npm ci` nur, wenn `node_modules`
  fehlt oder älter als `package-lock.json` ist (nach jedem Rechnerwechsel, Nextcloud synchronisiert
  `node_modules` nicht). Die Python-Abhängigkeiten installiert `uv run` selbst.
- **Ist ein Port belegt**, bricht das Skript ab, statt auf einen anderen Port auszuweichen. Die
  Werkzeuge nutzen 8000/5173 (vsv 8077/5173), die Register 8090. Gleichzeitig läuft deshalb
  immer nur ein Werkzeug.
- **Nur Standardbibliothek**, Python ≥ 3.9, läuft unter Linux und Windows gleich.
- **Vorlage:** `templates/dev.py`. Je Repo angepasst wird nur die Liste `SERVICES` oben. Alles unter
  der Markierung „Ab hier für alle Repos gleich“ wird nur in der Vorlage geändert und dann mit
  `node tools/sync-dev.mjs` in alle Repos übertragen. `npm run check` meldet Abweichungen.
  Neues Repo: Vorlage kopieren, `SERVICES` anpassen, in `tools/drift.json` eintragen.
- Im README des Repos steht im Abschnitt zum Starten zuerst `python dev.py`, danach die einzelnen
  Befehle für alle, die die Dienste getrennt starten wollen.

## 16 · Kopfzeile: `AppHeader`

- **Alle Workbench-Tools nehmen `AppHeader` aus `@pdl-lex/design`** statt eines eigenen Headers
  (seit v0.6.0). 44 px, Aufbau nach Handoff §1: links Logo, Marke („LexoTerm Tools“) und Pfad
  (Tool / Modul / ggf. Datensatz), rechtsbündig die Bedienelemente.
- **Feste Reihenfolge der rechten Gruppe** (seit v0.7.4, gilt auch für die Register). Was ein Tool
  nicht hat, entfällt, die übrige Reihenfolge bleibt:
  1. Befehlspalette
  2. sonstige Befehle (`tools`), z. B. „Export“, in den Registern der Korrektur-Modus
  3. Anordnung
  4. Hell/Dunkel
  5. Sprachwahl (`actions`)
  6. Anmelden bzw. Benutzer und Abmelden (`end`)
- **Nichts bricht um, die rechte Gruppe ist immer ganz sichtbar.** Reicht der Platz nicht, kürzt
  der Header stufenweise, bis alles passt:
  1. Befehlspalette: „Befehl, Modul…“ → „Befehl“
  2. Marke: „LexoTerm Tools“ → „LT Tools“
  3. Pfad: „… / letzte Ebene“ (der volle Pfad steht im Tooltip von „…“)
  4. letzte Ebene mit Auslassungspunkten
  5. Befehlspalette nur noch als Lupe
  Gemessen wird am tatsächlichen Inhalt, nicht über feste Breakpoints. Wird das Fenster breiter,
  kommen die vollen Texte zurück. Bis 640 px gilt die Mobil-Ansicht mit eigenem Kopf (§20).
- **Alle Elemente der rechten Gruppe sind 28 px hoch:** `HeaderButton`, `squareBtn`, Menüs als
  `<Menu header>` (seit v0.7.1).
- **Hell/Dunkel** zeigt das Ziel, wie der Tooltip und die Befehlspalette: im hellen Modus ein Mond, im
  dunklen eine Sonne (seit v0.7.3, gilt auch für die Register). Mobile Schalter mit der festen
  Beschriftung „Dunkler Modus“ tragen immer den Mond.
- **Was nur für die Arbeitsfläche gilt, steht über der Arbeitsfläche**, nicht in der Kopfzeile:
  Umschalter zwischen Ansichten derselben Daten und die Suche darin (Beispiel: adlorg, Organigramm/
  Netzwerk/Matrix/Stellen).
- **Export: oben die Gesamtdaten, unten das Ergebnis einer Aktion.**
  - Gesamtdaten (ganzer Graph, ganzes Modell, als Bild oder Daten): Menü „Export“ in der Kopfzeile, nur
    solange es etwas zu exportieren gibt (adlorg, dictgraph, stopword).
  - Ergebnis einer bestimmten Aktion der Nutzenden (z. B. die Trefferliste einer Prüfung): Knopf unten
    beim Ergebnis (dictconsistency, „CSV herunterladen“).
- Texte (Platzhalter, Titel der Anordnungs-Chips, Hell/Dunkel) über `labels`, für englische
  Oberflächen übersetzt.

## 17 · Register-Oberflächen

Die Register (`pdl-register-*`) folgen `design_handoff_register/`, nicht dem Workbench-Layout der
Werkzeuge. Sie sind generierte HTML-Seiten ohne React und binden `@pdl-lex/design` deshalb nicht ein.

**Es gelten auch hier:** §1–§5 (Statuszeile, Version, Icons, Logo, Schriften), §7–§10 (gespeicherte
Daten, Info-Seite, Farben, Tabellen), §12 (Lizenz), §14 (Schaltflächen und Verweise), §15 (`dev.py`),
§18 (Adressen; das Routing steht im Generator, „Informationen“ ganz unten in der Rail).

**Es gelten nicht:**

- §6 Befehlspalette: Strg+F springt in die Suche.
- §13 Anheften: Die Spalte zeigt den gewählten Eintrag, keine Parameter, und die Rail hat nur
  zwei bis drei Einträge. Beide bleiben fest. **Gemerkt** werden aber Theme und Anordnung
  (`<register>.theme`, `<register>.layout`; bwbhistofinder behält das alte Präfix `bwbmeta`).
- §16 `AppHeader`: Der Kopf ist eigenes HTML. Die Regel dahinter gilt: Nichts bricht um, der letzte
  Pfadteil kürzt, die Knöpfe rechts bleiben sichtbar.

**Gemeinsame Quelle** ist `pdl_registerfunktionen.frontend`. Die Generatoren setzen es ein, statt
es zu kopieren:

- `tokens_css()`: unveränderte Kopie von `css/tokens.css` (geprüft von `check-drift`). Nach einer
  Änderung hier die Datei dorthin kopieren und die Register neu bauen. Farben nur für ein Register
  (z. B. Kopf-Marker in Fischer) stehen im Generator hinter den Tokens.
- `register_css()`: Schaltflächen, Verweise, Kopf- und Statuszeile, schmale Fenster.

**Schmale Fenster** (bis 641 px, darunter die Mobil-Ansicht): Die Detailspalte schrumpft von 400 auf
260 px. Die Leiste über der Tabelle richtet sich nach der Breite der Liste (Container-Abfrage) und
geht kontrolliert auf zwei, dann drei Zeilen. Die Tabelle scrollt waagerecht, die flexible Spalte
behält mindestens 180 px.

## 18 · Adressen und Sprachparameter

- **Was über das Menü erreichbar ist, hat eine eigene Adresse** (`/daten`, `/info` …). Neuladen,
  Zurück/Vor und Weitergeben des Links führen zur selben Ansicht. `/` leitet auf die Startansicht,
  unbekannte Pfade ebenso.
- Pfade sind deutsch, klein, ohne Umlaute und ohne Schrägstrich am Ende. Feste Namen: `/info`
  (Informationen), `/schnittstelle` (API-Referenz), `/einstellungen`, `/einfuehrung`.
  **Nicht `/api…`**: Damit beginnen die Adressen des Backends, und der Vite-Proxy fängt alles ab, was so anfängt.
- **Ansicht ohne Voraussetzung öffnen:** Ein Link darf auch auf eine Ansicht zeigen, die Daten braucht.
  Sie sagt dann, was fehlt, und führt dorthin, statt leer zu bleiben oder umzuleiten.
- **`?lang=de|en`** wählt die Sprache und geht vor der gemerkten Einstellung, ohne sie zu ändern.
  Der Sprachschalter schreibt den Parameter in die Adresse. Werkzeuge ohne Übersetzung werten ihn noch
  nicht aus, behalten ihn beim Wechsel der Ansicht aber bei. Zustand, der zum Link gehört, steht
  ebenfalls in der Abfrage (dictgraph: `?graph=<id>`).
- **Umsetzung:** `useToolRoute(ROUTES, start)` und `useLanguage(…)` aus dem Paket (seit v0.8.0), ohne
  weitere Bibliothek; vsv mit seinem zustand-Store nimmt `routeFromPath` und `pushRoute`. modelplayground und ocrpipeline (mit Unterseiten) verwenden `react-router-dom`.
- **Server:** Unbekannte Pfade ohne Dateiendung beantwortet das Backend mit `index.html`, fehlende
  Dateien und unbekannte API-Pfade weiter mit 404 (`get_response` in `_SpaStaticFiles` bzw.
  `try_files` im Caddyfile).

## 19 · API-Referenz

- Werkzeuge, deren API von außen genutzt werden kann, haben eine Seite „API-Referenz“
  (dictconsistency, dictgraph, sgpredict, vsv). Sie zeigt je Endpunkt Methode, Pfad, eine kurze
  Beschreibung und ein kopierbares `curl`-Beispiel (`Endpoint`, `CodeBlock`).
- Oben steht ein `Callout` mit Basisadresse, Anmeldung und Fehlerform. In der Parameter-Spalte stehen
  Eckdaten sowie die Knöpfe zu Swagger UI und OpenAPI-Schema (`ApiSummary`).
- Die Seite nennt, was man braucht, um das Werkzeug zu benutzen; vollständig ist das OpenAPI-Schema.
  Wer einen Endpunkt ändert, zieht die Seite nach.

## 20 · Mobil-Ansicht

Gilt für die Werkzeuge mit Workbench-Layout, nicht für die Register (§17).

- **Bis 640 px Breite** (`useIsMobile()`) ersetzt `MobileWorkbench` aus dem Paket (seit v0.9.0) Kopfzeile,
  Rail und Parameter-Spalte. Kein Werkzeug baut Menü, Kopf oder Fußzeile selbst.
- **Aufbau:** Kopf (52 px) mit Menüknopf, Logo, „Marke / Ansicht“ und höchstens **einer** Hauptaktion.
  Darunter **eine** scrollende Spalte aus Parametern und Ergebnis, nie nebeneinander. Unten die
  Statuszeile (34 px) mit den wichtigsten ein bis zwei Angaben und der Version.
- **Menü** (von links), immer in dieser Reihenfolge: Navigation, abgesetzt API-Referenz, Informationen,
  Einstellungen (wie in der Rail, §13), Anordnung, Darstellung, Sprache, weitere Aktionen, Konto. Was ein
  Tool nicht hat, entfällt. Rail und Mobilmenü lesen dieselbe Eintragsliste. Eine Befehlspalette gibt es
  mobil nicht, deshalb muss alles Wichtige im Menü oder in der Ansicht erreichbar sein.
- **Anordnung:** „Parameter oben“ oder „Ergebnisse oben“, umschaltbar im Menü, gemerkt in
  `<tool>.mobileOrder` (`useStackOrder`). Vorgabe „Parameter oben“, wenn erst eine Eingabe ein Ergebnis
  bringt (dictconsistency, sgpredict, stopword, ocrpipeline); „Ergebnisse oben“, wenn sofort etwas zu
  sehen ist (adlorg, dictgraph, modelplayground, vsv).
- **Parameter** stehen in `MobileParams`: gleicher Kopf, gleicher Grund (`--lt-bg-2`) wie die
  Parameter-Spalte. Es sind dieselben Komponenten wie am Desktop, keine zweite Fassung.
- **Tabellen werden Karten** (`MobileCards`): ein Datensatz je Karte, Feldname links, Wert rechts,
  weitere Karten über „Mehr anzeigen“. AG Grid gibt es nur am Desktop (§10). Kleine Tabellen dürfen
  stattdessen in ihrem Rahmen waagerecht scrollen.
- **Graphen, Karten, Chat** bekommen mit `MobileFill` eine feste Höhe (Vorgabe 68 % des Bildschirms),
  damit darunter weitergescrollt werden kann.
- **Die Seite selbst scrollt nie waagerecht.** Feste Spaltenraster werden einspaltig, Werkzeugleisten
  brechen um. Prüfen bei 390 px, in jeder Ansicht und mit geladenen Daten.
- **Hinweistexte nennen keine Seite** („links“, „rechts“), sondern den Namen des Bereichs. Nichts darf
  nur beim Überfahren mit der Maus erscheinen.
