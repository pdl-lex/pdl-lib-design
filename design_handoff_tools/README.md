# Handoff: LexoTerm Tools — Wörterbuchkonsistenzprüfung (Modul „Rechtschreibung")

> **Hinweis:** Verbindlich sind die [Konventionen](../KONVENTIONEN.md) (Statuszeile, Version, Icons, Logo, Schriften,
> Befehlspalette, Info-Seite). Wo dieser Handoff davon abweicht, gelten die Konventionen.

## Overview
Diese Übergabe beschreibt die **Werkzeug-Oberfläche von LexoTerm Tools**, konkret das
Modul **„Stil und Schreibung → Rechtschreibung"** (Suche nach alten Reform-/
Hochdeutsch-Schreibungen in XML-Wörterbuchdaten).

Es ist ein **Workbench/IDE-Layout**: schmale Modul-Rail links, ein Konfigurator-Pane
(Tags, Wortliste, Optionen, „Prüfen"), und ein dominantes Ergebnis-Panel mit
Kennzahlen-Strip, Treffer-Tabelle und Pagination. Oben eine Befehlspalette (⌘K),
unten eine Statuszeile.

Dies ist die **Tool-Plattform**; das separat übergebene **Fischer-Register** ist eine
andere Ansicht derselben Plattform (gleiche Tokens, gleicher Header-/Rail-/Statusbar-
Aufbau).

**Neu in dieser Version:** eine eigenständige **Mobil-Ansicht** (gestapelt, 390×844)
als zweite Sektion im Prototyp — siehe Abschnitt „Mobil-Ansicht" weiter unten.

---

## About the Design Files
Die Dateien in `prototype/` sind **Design-Referenzen, erstellt in HTML** — ein Prototyp,
der Aussehen und Verhalten zeigt, **kein Produktionscode zum 1:1-Kopieren.** Aufgabe ist
es, dieses Design in der echten Codebasis nachzubauen und an die echte Logik
(XML-Scan, Tag-Filter, Wortliste, Export) anzuschließen.

Der Prototyp ist in **React (über Babel-im-Browser)** geschrieben — nur zum schnellen
Mocken. **Das ist keine Vorgabe für den Ziel-Stack.**

### Ziel-Stack — Empfehlung
- **Vanilla JS/HTML/CSS:** `tokens.css` ist reine CSS-Variablen und direkt übernehmbar.
  Layout = ein CSS-Grid; Komponenten sind simpel. Für die Treffer-Tabelle (potenziell
  tausende Zeilen) Server-Paginierung/Virtual Scrolling vorsehen.
- **React + Vite:** sinnvoll, sobald mehrere Module mit geteiltem State, Routing und
  einer echten Befehlspalette zusammenkommen — die JSX-Dateien sind dann ein guter
  Startpunkt. Das Tool hat mehr interaktive Logik (Palette, Filter, Layout-Modi) als das
  Register, daher ist React hier eher gerechtfertigt.

**Nicht** übernehmen: Babel-im-Browser, `design-canvas.jsx`, `tweaks-panel.jsx`
(Prototyp-Hülle), sowie die fest verdrahteten Beispieldaten in `shared.jsx`.

---

## Fidelity
**High-fidelity.** Farben, Typografie, Abstände und Interaktionen sind final gemeint.
`tokens.css` ist die Quelle der Wahrheit. Siehe `reference-light.png`.

---

## Layout — CSS Grid
Drei umschaltbare Anordnungen (Header-Schalter / Befehlspalette):

- **Konfiguration links (Default):** Spalten `railW 380px 1fr`, Areas
  `"head head head" / "rail cfg main" / "stat stat stat"`, Zeilen `44px 1fr 32px`.
- **Konfiguration rechts:** Spalten `railW 1fr 380px`, Areas `"rail main cfg"`.
  Border der Config-Pane wechselt von rechts auf links.
- **Konfiguration oben (gestapelt):** Spalten `railW 1fr`, Zeilen
  `44px minmax(320px,48%) 1fr 32px`, Areas `"head head" / "rail cfg" / "rail main" / "stat stat"`.
- **`railW`** = 56px (eingeklappt) oder 248px (angeheftet); Übergang animiert.

---

## Komponenten

### 1 — Header (`grid-area: head`, Höhe 44px)
`--lt-bg-0`, unten `1px solid --lt-line-1`, Padding `0 12px`, Flex gap 14.
- Logo (Raute, Grünverlauf) · „**LexoTerm Tools**" (600/13) · „/" ·
  „Wörterbuchkonsistenzprüfung" (`--lt-fg-3`) · „/" · „Rechtschreibung" (`--lt-fg-2`)
- Spacer
- **Befehlspalette-Pill** (Breite 240): Lupe + „Befehl, Modul, Tag…" + `⌘K`/`Strg+K`-Badge → öffnet Palette
- **Layout-Schalter** (segmentiert: panelL / panelR / panelT), aktiv = `--lt-bg-0` + Schatten
- **Theme-Schalter** (28×28, Sonne/Mond) → toggelt `data-theme`

### 2 — Modul-Rail (`grid-area: rail`)
`--lt-bg-0`, rechts Border. Zwei Zustände:
- **Eingeklappt (56px):** vertikale Icon-Glyphen je Menügruppe (Start/XML/Stil und
  Schreibung/LLM), aktive Gruppe in `--lt-primary` auf `--lt-primary-soft`, kleine
  Item-Count-Zahl oben rechts; unten Einstellungen-Zahnrad. Klick/Hover öffnet…
- **Ausgeklappt (248px):** Flyout (Hover, mit `--lt-shadow-pop`) oder angeheftet
  (Pin-Button, inline). Kopf „Navigation" + Pin. Aufklappbare Gruppen mit Unterpunkten;
  aktiver Punkt „Alte Rechtschreibung" hervorgehoben. Unten Einstellungen.

Menüstruktur (`LT_MENU` in `shared.jsx`): Start (Einführung, Daten) · XML (Validator,
Strukturanalyse, Tag-/Pfadsuche, Inhalt/Leere Tags, Einmaligkeit, Verschachtelung) ·
Stil und Schreibung (Anzahl und Länge, **Alte Rechtschreibung = aktiv**) · LLM (Chat,
OCR, Einstellungen).

### 3 — Konfigurator-Pane (`grid-area: cfg`, Breite 380px)
`--lt-bg-0`, Border je nach Layout-Seite. Aufbau:
- **Modulkopf** (`--lt-bg-2`): Eyebrow „STIL UND SCHREIBUNG", Titel „Rechtschreibung" +
  Mono-Tag „vor 1996/2006", Beschreibungstext.
- **Scroll-Bereich** (`--lt-bg-2`, Padding 12, gap 10) mit drei **aufklappbaren
  Sektionen** (`SectionFold` — Karte mit `--lt-shadow-1`, Kopf mit Chevron + Titel +
  Mono-Badge):
  - **Tags** (Badge „29+8"): Combobox „Tag filtern oder hinzufügen…" + „37 verfügbar";
    Legende „Durchsucht 29" (grüner Punkt); **Pills** der eingeschlossenen Tags
    (`--lt-primary-soft`/`--lt-g-700`, je mit ×); Legende „Ausgeschlossen 8" (roter
    Punkt); **Pills** der ausgeschlossenen Tags (`--lt-err-soft`/`--lt-err`).
  - **Wortliste** (Badge „15 040"): Datei-Chip „integriert.tsv · 15 040 Einträge · 0
    eigene" mit Download/Upload-Icons; Modus-Segmented „Ergänzen | Ersetzen".
  - **Optionen** (Badge „3", eingeklappt): drei Toggle-Zeilen (Groß-/Kleinschreibung
    beachten = an; Treffer in Attributen = aus; Erste 100 Treffer/Tag = an).
- **Run-Zeile** (`--lt-bg-2`, oben Border): Primär-Button **„Prüfen"** (Play-Icon +
  `⌘↵`/`Strg+↵`) + Refresh-Icon-Button.

### 4 — Ergebnis-Panel (`grid-area: main`)
Vertikaler Flex: Toolbar · Stat-Strip · Tabelle · Footer.
- **Toolbar** (Höhe 44, Border unten): „Ergebnisse" + Mono „399 Treffer · aus 3 842
  Dateien · 4.17 s". Bei aktivem Filter: Filter-Chip mit farbigem Punkt + Dimension +
  Wert + × (klick = Filter löschen). Rechts **Filter-Box** „Treffer filtern…" (220px)
  mit `⌘F`/`Strg+F`-Badge.
- **Stat-Strip** (4-Spalten-Grid `1.1fr 1.6fr 1.6fr 1fr`, je rechts Border):
  - **Top-Regel** „ß → ss" · „187 · 47%" + grüne Sparkbars (byRule)
  - **Tags** „7 betroffen" · „bedeutung · 124" + blaue Sparkbars (byTag)
  - **Bände** „7 Hefte" · „Spitze Bd. 2, H. 13" + gelbe Sparkbars (byVolume)
  - **Wortliste** „15 040" · „100% genutzt" + horizontaler Balken
  - Sparkbars sind **interaktiv**: Hover = Tooltip, Klick auf Balken **filtert** die
    Tabelle nach dieser Dimension (Regel/Tag/Band) und setzt den Filter-Chip oben.
- **Treffer-Tabelle** (`table-layout: fixed`, Schrift 12.5):
  Spalten — Checkbox 42 · **Datei** (auto, sortiert asc) · **Zeile** 72 (rechts) ·
  **Tag** 132 · **Gefunden** 122 · **Vorschlag** 150 · **Kontext** (auto) · **Quelle** 150.
  Kopf: Höhe 40, sticky, Border unten `--lt-line-2`; Spalten resizable (Hover-Resizer),
  Filter-Icon je Spalte bei Hover. Zeilen: Hover `--lt-bg-1`.
  Zellinhalt: Datei = Mono + Verzeichnis-Suffix; Zeile = Mono rechts; Tag = Mono-Chip
  (`--lt-bg-2`); **Gefunden** = Mono in `--lt-err`; **Vorschlag** = `LTDiff` (geänderte
  Zeichen in `--lt-primary` auf `--lt-primary-soft` hervorgehoben); Kontext = kursiv,
  ellipsis; Quelle = Mono `--lt-fg-3`.
- **Footer** (Höhe 48, Border oben): **Aktionen links** (gefüllte Buttons) „CSV
  herunterladen" + „Datei öffnen"; **Pagination rechts**: Seitengröße-Select „50",
  „1–50 von 399", First/Prev/Seite 1 von N/Next/Last.

### 5 — Statuszeile (`grid-area: stat`, Höhe 32px)
`--lt-bg-0`, oben Border, Mono 11 `--lt-fg-3`. Items mit rechtem Border:
„Daten: /mnt/data/wb_xml" (grüner Punkt) · „Dateien: 3 842 · 147 MB" · „LLM: nicht
konfiguriert" (gelber Punkt) · „Letzter Lauf: 4.17 s" · Spacer · „TL0" · „DE" (nur wenn
umschaltbar) · Tastenkürzel-Hinweis „⌘K Befehle · ? Hilfe" · **rechts außen die Version** „v0.1.0"
(mit linker Trennlinie, aus `package.json`). Kein „UTF-8".

### 6 — Befehlspalette (Overlay, ⌘K)
Modal (580px) mittig oben, abgedunkelter Hintergrund. Sucheingabe + `Esc`-Badge;
gruppierte Aktionen (Module, Tags, Aktionen, Einstellungen) mit Icon + Label + optionaler
Tastenkürzel-/↵-Hinweis. Voll tastaturbedienbar (↑/↓ Navigation, ↵ Ausführen). Im
Prototyp lösen Aktionen Demo-Toasts aus bzw. schalten Layout/Theme real.

---

## Mobil-Ansicht (gestapelt, 390×844)

Das Workbench-Layout wird auf schmalen Screens zu einer **vertikal gestapelten,
scrollbaren Spalte**. Datei: `prototype/variant-b-mobile.jsx`, Bausteine in
`prototype/mobile-shared.jsx`. Der Prototyp zeigt sie in zwei Artboards: Hauptansicht
und „Menü offen".

**Aufbau (von oben nach unten):**
1. **iOS-Statusleiste** — reine Prototyp-Deko, im Realsystem entfällt sie.
2. **Header (52px):** Hamburger (44px) · Logo · Breadcrumb „Tools / Rechtschreibung" ·
   rechts der Primar-Button **„Prüfen"** (bleibt im Header sichtbar).
3. **Parameter-Pane** (= Konfigurator des Desktops): Modulkopf + die drei aufklappbaren
   Sektionen **Tags / Wortliste / Optionen** (`VB_SectionFold`, `VB_TagComboBox`,
   `VB_TagPills`, `VB_OptionRow` aus der Desktop-Datei wiederverwendet).
4. **Ergebnisse:** Kopfzeile (Trefferzahl + Filter-/CSV-Icons), optionaler Filter-Chip,
   **Statistik-Akkordeon** (`Statistik`, standardmäßig **eingeklappt**; Kennzahl-Karten +
   Balkenblöcke Nach Regel/Tag/Band — **antippen filtert**). Darunter die Treffer als
   **Karten** (Datei/Zeile, Tag, Gefunden → `LTDiff`-Vorschlag, Kontext, Quelle).
5. **Statuszeile (34px):** Datenpfad + LLM-Status.

**Menü (Slide-in-Modal von links, via Hamburger):** die Rail- und Header-Steuerungen
des Desktops ziehen hier hinein —
- **Navigation:** die vollständige `LT_MENU`-Baumstruktur (Gruppen auf-/zuklappbar,
  aktiver Punkt „Alte Rechtschreibung") + Einstellungen
- **Layout:** Segmented „Parameter oben | Ergebnisse oben" (kehrt die Stapel-Reihenfolge
  um — Äquivalent zum Desktop-Layout-Schalter)
- **Darstellung:** Toggle „Dunkler Modus" (setzt `data-theme`)

**Verhalten:**
- **Statistik-Kopf antippen** → Akkordeon auf/zu.
- **Balken antippen** → filtert die Karten-Liste nach Regel/Tag/Band; Filter-Chip oben;
  erneut tippen oder Chip-✕ hebt auf (gleiche Logik wie Desktop-Stat-Strip).
- **Hamburger** → Menü öffnen; Backdrop oder ✕ schließt.
- **Reduziert vs. Desktop:** keine Befehlspalette-Pill, kein Layout-Schalter/Theme-Button
  im Header (Navigation/Layout/Theme im Menü); Rail entfällt zugunsten des Modals;
  Ergebnistabelle wird zur Kartenliste.

**Breakpoint (real):** unter ~640px auf die gestapelte Ansicht wechseln; Desktop-Grid
darüber. `mobile-shared.jsx` liefert die touch-tauglichen Bausteine mit ≥44px-Hit-Targets.

---

## Interactions & Behavior
- **⌘K / Strg+K** → Befehlspalette öffnen/schließen; **Esc** schließt.
- **Sparkbar klicken** → Tabelle nach Regel/Tag/Band filtern; Filter-Chip in Toolbar;
  Trefferzahl aktualisiert sich; erneut klicken oder Chip-× hebt Filter auf.
- **Layout-Schalter** → links / rechts / oben (Grid-Umbau).
- **Rail anheften (Pin)** → Navigation bleibt ausgeklappt (248px); sonst Hover-Flyout.
- **Sektionen** (Tags/Wortliste/Optionen) auf-/zuklappbar.
- **Theme-Schalter** → `data-theme = light|dark` auf `:root`.
- **„Prüfen"** (Primäraktion) → im Realsystem den XML-Scan starten.
- Im Prototyp sind Combobox/Filter-Box/Toggles **statisch** (kein echter Scan); nur
  Palette, Layout, Theme und Stat-Filter sind funktional.

## State (real benötigt)
- aktives Modul/Menüpunkt · `railPinned` · `layout` (left|right|bottom) · `theme`
- Tag-Auswahl (included/excluded) · Wortlisten-Modus (Ergänzen/Ersetzen) · Optionen
- Scan-Ergebnisse (paginiert) · aktiver Stat-Filter · Tabellensortierung/-filter
- Aggregate für Stat-Strip (byRule/byTag/byVolume), Gesamtzahl, Laufzeit, Dateizahl

### Datenmodell Trefferzeile (`LT_RESULTS` in `shared.jsx`)
```
file: string      // "Abriß.xml"
dir: string       // Verzeichnis/Buchstabe "A"
line: number      // Fundzeile
tag: string       // XML-Tag, in dem der Treffer liegt
found: string     // gefundene (alte) Schreibung
sugg: string      // Vorschlag (neue Schreibung)
context: string   // Textauszug
print: string     // Quelle "BWB Bd. 2, H. 13"
```
Stat-Aggregate `LT_STATS`: `total`, `byRule[]`, `byTag[]`, `byVolume[]` (je `{name,count[,pct]}`),
`durationMs`, `filesScanned`, `bytesScanned`.

## Design Tokens
Alle Werte in **`prototype/tokens.css`** (light + `[data-theme="dark"]` + Dichte
`[data-density="airy|regular|dense"]`). Kern:
- **Grün-Rampe** `--lt-g-50…900`; Primary `--lt-g-500 #2d8159` (dark `--lt-g-400 #4ea87b`),
  `--lt-on-primary`, `--lt-primary-soft`, `--lt-primary-line`
- **Flächen (light):** `--lt-bg-0 #fff` · `--lt-bg-1 #f7faf8` · `--lt-bg-2 #eef2ef`
- **Linien:** `--lt-line-1` · `--lt-line-2`; **Text:** `--lt-fg-1…4`
- **Status:** warn `#b6791f` · err `#b03a3a` · info `#2a6fa8` (+ soft/line)
- **Radien** xs3/sm5/md7/lg10/xl14 · **Schatten** `--lt-shadow-1/2/pop`
- **Schriften:** Sans „Noto Sans" · Mono „Noto Sans Mono" (Kennzahlen, Codes, Dateinamen,
  Tags, Tastenkürzel) · Serif „Noto Serif" (im Tool kaum genutzt). Im Code **lokal** einbinden
  (`@fontsource/*`), nicht über Google Fonts wie im Prototyp.
- Hilfsklassen `.lt-eyebrow`, `.lt-kbd` (Tastenkürzel-Badge), `.lt-mono` in `tokens.css`.

## Assets
- **Logo** [`assets/lexoterm_logo.svg`](../assets/lexoterm_logo.svg), Favicon [`assets/favicon.ico`](../assets/favicon.ico).
  Im Prototyp rendert `LTLogo` (in `shared.jsx`) dieselbe Grafik; im Code die Datei einbinden.
- **Icons** aus **lucide** (`lucide-react`). `LTIcon` im Prototyp bildet die alten Namen (search,
  chevron, filter, panelL …) auf lucide-Icons ab, die Zuordnung steht in den
  [Konventionen](../KONVENTIONEN.md#3--icons). Keine selbst gezeichneten Icons.
- **Mini-Charts** `Sparkbars`, `HBar`, **Diff** `LTDiff`, **Segmented**, **Toggle** —
  als wiederverwendbare Komponenten nachbauen.

## Files
- `prototype/LexoTerm Tools Design.html` — Einstieg; lädt Tokens, Fonts, Skripte; rendert
  Desktop `<VariantB/>` **und** Mobil `<VariantBMobile/>` als zwei Canvas-Sektionen. Die
  umgebende Canvas-/Tweaks-Hülle ist **nur Prototyp-Gerüst**.
- `prototype/variant-b.jsx` — **die Desktop-Tool-Ansicht** (Header, Rail, Konfigurator,
  Ergebnis-Panel, Stat-Strip, Tabelle, Footer, Statuszeile, Befehlspalette, Toast) +
  wiederverwendbare Bausteine `VB_SectionFold`, `VB_TagComboBox`, `VB_TagPills`,
  `VB_OptionRow`, `VB_matchRow`.
- `prototype/variant-b-mobile.jsx` — **die Mobil-Ansicht** (gestapelt: Header mit
  „Prüfen", Parameter-Pane, Statistik-Akkordeon, Ergebnis-Karten, Statuszeile,
  Slide-in-Menü). Nutzt die `VB_*`-Bausteine aus der Desktop-Datei wieder.
- `prototype/mobile-shared.jsx` — touch-taugliche Mobil-Bausteine (`MPhone`,
  `MStatusBar`, `MHeader`, `MMenu`, `MMenuRow`, `MMenuToggle`, `MSegmented`, `MStats`,
  `MStatCard`, `MSectionHead`, `MFooter`).
- `prototype/shared.jsx` — Beispieldaten (`LT_MENU`, `LT_TAGS_*`, `LT_RESULTS`,
  `LT_STATS`, `LT_VERSION`) + Bausteine (`LTIcon` mit lucide-Daten, `LTLogo`, `Sparkbars`,
  `HBar`, `LTDiff`, `Segmented`).
- `prototype/tokens.css` — **Design-Tokens, Stack-neutral, direkt übernehmbar.**
- `prototype/design-canvas.jsx`, `prototype/tweaks-panel.jsx` — Prototyp-Hülle,
  **nicht** in die echte App übernehmen.
- `reference-light.png` — Referenz-Screenshot (heller Modus).
