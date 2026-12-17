# Handoff: Fischer-Register (LexoTerm Tools)

> **Hinweis:** Verbindlich sind die [Konventionen](../KONVENTIONEN.md) (Statuszeile, Version, Icons, Logo, Schriften,
> Befehlspalette, Info-Seite). Wo dieser Handoff davon abweicht, gelten die Konventionen.

## Overview
Diese Übergabe beschreibt die **Register-Ansicht für das Fischer'sche Schwäbische
Wörterbuch** im LexoTerm-Tools-Design. Es ist ein Werkzeug zum **Durchsuchen und
Inspizieren** eines lexikografischen Registers: links die Detailansicht eines
gewählten Eintrags, in der Mitte/rechts eine filterbare Liste aller Lemmata mit
Basiskennzahlen, oben eine Modul-Navigation, unten eine Statuszeile.

Die Ansicht folgt dem „Workbench"-Muster (IDE-artiger Split-View): schmale
Icon-Rail · Parameter-Pane · großes Ergebnis-Panel · Statuszeile.

**Neu in dieser Version:** eine eigenständige **Mobil-Ansicht** (gestapelt, 390×844)
als zweite Sektion im Prototyp — siehe Abschnitt „Mobil-Ansicht" weiter unten.

---

## About the Design Files
Die Dateien in `prototype/` sind **Design-Referenzen, erstellt in HTML** — also ein
Prototyp, der Aussehen und Verhalten zeigt, **kein Produktionscode zum 1:1-Kopieren.**
Aufgabe ist es, dieses Design in der echten Codebasis nachzubauen und an die echte
Datenquelle (die ~12 383 Registereinträge) anzuschließen.

Der Prototyp ist in **React (über Babel-im-Browser)** geschrieben — das war nur zum
schnellen Mocken praktisch. **Das ist keine Vorgabe für den Ziel-Stack.**

### Ziel-Stack — Empfehlung
Die aktuelle App ist **HTML/CSS/etwas JS**. Beides ist gangbar:

- **Vanilla JS/HTML/CSS (passt zum Ist-Zustand):** `tokens.css` ist reine
  CSS-Variablen und kann unverändert übernommen werden. Das Layout ist ein einziges
  CSS-Grid; die Komponenten sind simpel (Tabelle, Sidebar, Statuszeile) und brauchen
  kein Framework. Für eine Liste mit 12 383 Zeilen empfiehlt sich serverseitige
  Paginierung oder Virtual Scrolling — sonst wird das DOM zu groß.
- **React + Vite (wenn die App wächst):** sinnvoll, sobald mehrere Register/Module,
  geteilter State und Routing dazukommen. Die JSX-Dateien im Prototyp lassen sich dann
  als Ausgangspunkt für echte Komponenten nehmen.

**Nicht** übernehmen: Babel-im-Browser, die `design-canvas.jsx`/`tweaks-panel.jsx`
(reine Prototyp-Hülle), die fest verdrahteten Beispieldaten.

---

## Reference Screenshots
- `reference-light.png` — Gesamtansicht im hellen Modus
- `reference-dark.png` — Gesamtansicht im dunklen Modus

(Zeigen den oberen/linken Bildausschnitt der Ansicht; die maßgebliche Quelle bleibt
der lauffähige Prototyp in `prototype/`.)

## Fidelity
**High-fidelity.** Farben, Typografie, Abstände und Interaktionen sind final gemeint.
Pixelgenau nachbauen, dabei `tokens.css` als Quelle der Wahrheit nutzen.

---

## Screens / Views

### Ansicht: Fischer-Register (eine Seite, Split-View)

**Zweck:** Lemmata durchsuchen, einen Eintrag wählen und dessen Details + Faksimile
+ Rohtext einsehen.

**Layout — CSS Grid, gesamte Fläche:**
- Spalten: `56px  400px  1fr`  (Rail · Detail-Pane · Liste)
- Zeilen: `44px  1fr  32px`     (Header · Inhalt · Statuszeile)
- Grid-Areas:
  ```
  "head head head"
  "rail cfg  main"
  "stat stat stat"
  ```
- **Layout-Umschaltung „Details links/rechts":** bei „rechts" werden Spalten zu
  `56px 1fr 400px` und Areas zu `"rail main cfg"`. Die Detail-Pane wechselt die Seite,
  ihr Trenner-Border wechselt von `border-right` (links) auf `border-left` (rechts).

#### Komponente 1 — Header (`grid-area: head`, Höhe 44px)
- Hintergrund `--lt-bg-0`, unten `1px solid --lt-line-1`, Padding `0 12px`, Flex, gap 14.
- Inhalt links → rechts:
  - Wortmarke (Rauten-Logo, 18px, Grünverlauf `--lt-g-400`→`--lt-g-700`)
  - „**LexoTerm Tools**" (600, 13px) · grauer „/" · „Register" (`--lt-fg-3`) · „/" ·
    „Fischer" (`--lt-fg-2`)
  - Flex-Spacer
  - „Schwäbisches Wörterbuch" (Serif, 13px, `--lt-fg-3`)
  - **Layout-Schalter** (segmentiert, 2 Buttons: panelL/panelR-Icon), aktiv = `--lt-bg-0`
    + Schatten `--lt-shadow-1`
  - **Theme-Schalter** (28×28 Button, Sonne/Mond-Icon) → toggelt `data-theme`

#### Komponente 2 — Icon-Rail (`grid-area: rail`, Breite 56px)
- Hintergrund `--lt-bg-0`, rechts `1px solid --lt-line-1`, vertikaler Flex, zentriert.
- Zwei **Buchstaben-Glyphen** (40×40, Serif 19px/600, `border-radius --lt-r-md`):
  - **F** = Fischer-Register (aktiv: Text `--lt-primary`, Hintergrund `--lt-primary-soft`,
    Border `--lt-primary-line`)
  - **M** = Meta-Register
  - inaktiv: Text `--lt-fg-3`, transparent
- unten: Zahnrad-Icon (Einstellungen, `--lt-fg-3`).

#### Komponente 3 — Parameter-Pane = Registerdetails (`grid-area: cfg`, Breite 400px)
Zeigt den aktuell in der Liste gewählten Eintrag.
- **Kopf** (Padding `16px 18px 14px`, Hintergrund `--lt-bg-2`, unten Border):
  - Eyebrow „REGISTEREINTRAG" (Mono, 11px, letter-spacing .10em, uppercase, `--lt-fg-3`)
  - Lemma als **Serif-Titel** 26px/600 inkl. Hochstellung (z. B. `ab-äschere` + `ⁿ` als
    `<sup>`, 0.7em)
  - Meta-Zeile (Mono 12px): Typ-Badge (Eintrag = grün `--lt-primary-soft`/`--lt-g-700`;
    Verweis = blau `--lt-info-soft`/`--lt-info`) · „Seite N · Spalte L/R" · optional
    „† ausgestorben" in `--lt-err`
- **Inhalt** (scrollbar, Padding `16px 18px`, vertikale Sektionen gap 18):
  - **Definition** (oder bei Verweis: „Verweis" → Ziel in `--lt-info`): Eyebrow + Serif
    15px/1.55. Leere Definition → kursiver Platzhalter `--lt-fg-4`.
  - **Originalausschnitt:** Eyebrow + Mono-Caption „S. N, Spalte X" + Faksimile-**Platzhalter**
    (Höhe 96px, diagonal gestreifter Hintergrund aus `--lt-bg-2`/`--lt-bg-1`, zentriertes
    Mono-Label „Faksimile-Ausschnitt"). → **Hier später das echte Scan-Bild rendern.**
  - **Rohtext:** Eyebrow + Box (`--lt-bg-1`, Border, `--lt-r-sm`) mit Mono 11.5px, kursiv,
    `--lt-fg-2`.

#### Komponente 4 — Ergebnis-Panel (`grid-area: main`)
Vertikaler Flex: Toolbar · Stat-Strip · Tabelle.

- **Toolbar** (Höhe 44px, Padding `0 16px`, Border unten):
  - „Register" (600, 13px) · Trefferzahl (Mono: gefiltert = Anzahl, sonst „12 383") + „Einträge"
  - Flex-Spacer
  - **Filter-Box** (Breite 300px, `--lt-bg-1`, Border, `--lt-r-sm`): Lupe-Icon +
    Input „Lemma suchen (tippfehlertolerant)…" + Tastenkürzel-Badge `Strg+F`/`⌘F`.
    Filtert die Liste live nach `lemma.includes(query)`.
  - **CSV-Button** (Outline, Höhe 30px, Download-Icon + „CSV").
- **Stat-Strip** (3-Spalten-Grid `0.8fr 1fr 2.3fr`, Border unten, je Spalte rechts Border):
  - **Bände:** Eyebrow + „6" + Mono-Sub „I–VI · 1904–1936"
  - **Einträge:** Eyebrow + Mono „12 383" + Sub „davon 2 461 Verweise"
  - **Einträge je Buchstabe:** Eyebrow + „Spitze: S" + Sub „1 480 · Tief: Q 30" +
    **Sparkbars** (Balken A–Z, 380×28, `--lt-primary`, Hover-Tooltip mit Name/Anzahl)
- **Tabelle** (`table-layout: fixed`, Schrift 13px):
  - Spalten / Breiten: **Lemma 280** · **Wortart 92** · **Definition / Verweis auto** ·
    **Typ 108** · **Seite 64 (rechts)** · **† 40 (zentriert)**
  - Kopf: Höhe 40, sticky top, Border unten `--lt-line-2`, Labels 12.5px/500.
  - Zeilen: Border unten `--lt-line-1`, klickbar → setzt Auswahl. Aktive Zeile:
    Hintergrund `--lt-primary-soft` + linker Akzent `inset 2px 0 0 --lt-primary`.
    Hover: `--lt-bg-1` (siehe `.agm-row` in der HTML-`<style>`).
  - Zelleninhalt:
    - *Lemma:* optional rotes †-Badge (14×14, `--lt-err-soft`/`--lt-err-line`), dann
      Lemma in Serif; bei Verweis vorangestellter blauer Pfeil „→".
    - *Wortart:* Mono 12px `--lt-fg-3` (f., st., schw. …)
    - *Definition:* einzeilig mit Ellipsis (`title` = Volltext); Verweis = kursiver
      Serif-Link „→ Ziel" in `--lt-info`.
    - *Typ:* „Eintrag" (`--lt-fg-2`) / „Verweis" (`--lt-info`)
    - *Seite:* Mono, rechtsbündig, `--lt-fg-3`
    - *†:* „†" in `--lt-err`, sonst leer

**Verweise sind klickbar:** Verweisziel („→ Habe“), Typ „Verweis“ in der Tabelle und der
Badge „Verweis“ im Detail springen zum Ziel-Eintrag (blau = klickbar, gestrichelt unterstrichen).

#### Komponente 5 — Statuszeile (`grid-area: stat`, Höhe 32px)
- Hintergrund `--lt-bg-0`, oben Border, Mono 11px `--lt-fg-3`. Items mit rechtem Border:
  - grüner Punkt + „Register: Fischer" (bzw. „Meta")
  - „Quelle: Schwäbisches Wörterbuch"
  - „Bände: 6"
  - Flex-Spacer · „DE" (nur wenn umschaltbar; kein „UTF-8")
  - hervorgehoben: **„12 383 Einträge gesamt"** (Zahl in `--lt-fg-1`/600)
  - **rechts außen die Version** „v0.1.0" (mit linker Trennlinie; vom Generator aus `pyproject.toml`)

---

---

## Mobil-Ansicht (gestapelt, 390×844)

Der Split-View wird auf schmalen Screens zu einer **vertikal gestapelten, scrollbaren
Spalte** aufgelöst. Datei: `prototype/fischer-register-mobile.jsx`, Bausteine in
`prototype/mobile-shared.jsx`. Der Prototyp zeigt sie in zwei Artboards: Hauptansicht
und „Menü offen".

**Aufbau (von oben nach unten):**
1. **iOS-Statusleiste** (Uhrzeit, Signal/WLAN/Akku) — reine Prototyp-Deko, im Realsystem
   entfällt sie.
2. **Header (52px):** Hamburger-Button (44px Touch-Target) · Rauten-Logo · Breadcrumb
   „Register / Fischer".
3. **Detail-Pane** (= Parameter-Pane des Desktops): Registereintrag mit Serif-Lemma,
   Typ-Badge, Seite/Spalte, Definition/Verweis, Faksimile-Platzhalter, Rohtext.
4. **Registerliste** mit eigener Kopfzeile (Trefferzahl + CSV-Icon), **Suchfeld**
   (tippfehlertolerant) und **Statistik-Akkordeon** (`Statistik`, standardmäßig
   **eingeklappt**; enthält Kennzahl-Karten + „Einträge je Buchstabe"-Sparkbars).
   Darunter die Einträge als **antippbare Karten** (Lemma, Wortart, Seite, Definition/
   Verweis; aktive Karte = `--lt-primary-soft` + linker Akzent).
5. **Statuszeile (34px):** Register-Name + Gesamtzahl „12 383 Einträge".

**Menü (Slide-in-Modal von links, via Hamburger):** die Rail- und Header-Steuerungen
des Desktops ziehen hier hinein —
- **Register:** F (Fischer) / M (Meta) / Einstellungen
- **Layout:** Segmented „Detail oben | Liste oben" (kehrt die Stapel-Reihenfolge um —
  Äquivalent zum Desktop-Layout-Schalter links/rechts)
- **Darstellung:** Toggle „Dunkler Modus" (setzt `data-theme`)

**Verhalten:**
- **Karte antippen** → `selected`; Detail-Pane oben aktualisiert sich.
- **Suchfeld** → filtert die Liste live (`lemma.includes`).
- **Statistik-Kopf antippen** → Akkordeon auf/zu.
- **Hamburger** → Menü öffnen; Backdrop oder ✕ schließt.
- **Reduziert vs. Desktop:** kein sichtbarer Layout-Schalter/Theme-Button im Header
  (beides im Menü); Rail entfällt zugunsten des Modals.

**Breakpoint (real):** unter ~640px auf die gestapelte Ansicht wechseln; Desktop-Grid
darüber. `mobile-shared.jsx` liefert die touch-tauglichen Bausteine (`MHeader`, `MMenu`,
`MMenuRow`, `MMenuToggle`, `MSegmented`, `MStats`, `MStatCard`, `MFooter`) mit
≥44px-Hit-Targets.

---

## Interactions & Behavior
- **Zeile klicken** → `selected` = Index; Detail-Pane (Komponente 3) rendert diesen Eintrag.
- **Filter-Box tippen** → Liste filtert live (case-insensitiv, Teilstring auf Lemma).
  „tippfehlertolerant" ist im echten System fuzzy gemeint (z. B. Levenshtein/Trigramm) —
  im Prototyp nur `includes`.
- **F / M in der Rail** → Register wechseln (im Prototyp nur Zustand + Statuszeile).
- **Layout-Schalter** → Detail-Pane links/rechts (Grid-Umbau, s. o.).
- **Theme-Schalter** → setzt `document.documentElement[data-theme] = "light"|"dark"`.
- **CSV** → aktuelle (gefilterte) Treffer exportieren.
- Keine Lade-/Fehlerzustände im Prototyp — im Realsystem für Suche/Paginierung ergänzen.
- Entfernt gegenüber dem alten Tool: Buttons „Prüfen" und „Datei öffnen" gibt es nicht.

## State Management
- `register: "F" | "M"` — aktives Register
- `selected: number` — Index des gewählten Eintrags (Default 8 = `ab-äschereⁿ`)
- `layout: "left" | "right"` — Seite der Detail-Pane
- `dark: boolean` — gespiegelt aus `data-theme`
- `q: string` — Filtertext (lokal im Ergebnis-Panel)
- **Datenbedarf real:** paginiertes/lazy Laden der Einträge; je Eintrag Felder siehe unten;
  Faksimile-Bild-URL je Eintrag (Seite/Spalte); Aggregat „Einträge je Buchstabe" + Gesamtzahl.

### Datenmodell eines Eintrags (aus dem Prototyp)
```
lemma: string            // "ab-äschere"
sup?: string             // Hochstellung, z. B. "n"
wortart?: string         // "f." | "st." | "schw." …
typ: "Eintrag" | "Verweis"
def?: string             // Definitionstext (Eintrag)
verweis?: string         // Zielsymbol (Verweis)
rohtext?: string         // unformatierter OCR-/Quelltext
seite: number
spalte: "L" | "R"
dagger?: boolean         // † = ausgestorben
```

## Design Tokens
Alle Werte stehen in **`prototype/tokens.css`** (light + dark via `[data-theme="dark"]`,
plus Dichte-Varianten `[data-density]`). Kernwerte:
- **Primär/Grün-Rampe:** `--lt-g-50 … --lt-g-900`; Primary = `--lt-g-500` `#2d8159`
  (dark: `--lt-g-400` `#4ea87b`)
- **Flächen (light):** `--lt-bg-0 #ffffff` · `--lt-bg-1 #f7faf8` · `--lt-bg-2 #eef2ef`
- **Linien:** `--lt-line-1 #e6eae7` · `--lt-line-2 #d3dad6`
- **Text:** `--lt-fg-1 #0d1411` · `--lt-fg-2 #3e4845` · `--lt-fg-3 #6c7672` · `--lt-fg-4 #99a19d`
- **Status:** warn `#b6791f` · err `#b03a3a` · info `#2a6fa8` (+ soft/line-Varianten)
- **Radien:** xs 3 · sm 5 · md 7 · lg 10 · xl 14 (px)
- **Schatten:** `--lt-shadow-1/2/pop`
- **Schriften:** Sans „Noto Sans" · Serif „Noto Serif" (Lemma/Definition) ·
  Mono „Noto Sans Mono" (Kennzahlen, Codes, Tastenkürzel)
- **Eyebrow-Label** und **Tastenkürzel-Badge (`.lt-kbd`)**: siehe `.lt-eyebrow` / `.lt-kbd`
  in `tokens.css`.

## Assets
- **Logo:** [`assets/lexoterm_logo.svg`](../assets/lexoterm_logo.svg), Favicon [`assets/favicon.ico`](../assets/favicon.ico) —
  als Datei einbinden (`LTLogo` in `shared.jsx` zeigt dieselbe Grafik).
- **Icons:** aus **lucide** (in generierten Seiten als lokale SVGs aus `lucide-static` unter
  `vendor/lucide/`). `LTIcon` im Prototyp bildet die alten Namen auf lucide ab, siehe
  [Konventionen](../KONVENTIONEN.md#3--icons). Keine selbst gezeichneten Icons.
- **Faksimile-Ausschnitte:** im Prototyp **Platzhalter** (gestreifter Block). Real: das
  gescannte Spaltenbild je Eintrag (Seite/Spalte) laden.
- Schriften: Noto Sans / Serif / Mono. Der Prototyp lädt sie von Google Fonts; im Register
  liegen sie **lokal** unter `vendor/fonts/` (keine CDN-Aufrufe zur Laufzeit).

## Files
- `prototype/LexoTerm Register Design.html` — Einstieg; lädt Tokens, Fonts, Skripte;
  rendert Desktop `<FischerRegister/>` **und** Mobil `<FischerRegisterMobile/>` als zwei
  Canvas-Sektionen (umschließende Canvas-/Tweaks-Hülle ist **nur Prototyp-Gerüst**).
- `prototype/fischer-register.jsx` — **die Desktop-Ansicht** (Header, Rail, Detail-Pane,
  Ergebnis-Panel, Stat-Strip, Statuszeile) + Beispieldaten `FR_ENTRIES`, `FR_BY_LETTER`
  + wiederverwendbares `FR_Lemma`.
- `prototype/fischer-register-mobile.jsx` — **die Mobil-Ansicht** (gestapelt: Header,
  Detail, Statistik-Akkordeon, Registerliste, Statuszeile, Slide-in-Menü). Nutzt
  `FR_ENTRIES`/`FR_BY_LETTER`/`FR_Lemma` aus der Desktop-Datei wieder.
- `prototype/mobile-shared.jsx` — touch-taugliche Mobil-Bausteine (`MPhone`,
  `MStatusBar`, `MHeader`, `MMenu`, `MMenuRow`, `MMenuToggle`, `MSegmented`, `MStats`,
  `MStatCard`, `MSectionHead`, `MFooter`).
- `prototype/shared.jsx` — `LTIcon` (lucide-Daten), `LTLogo`, `LT_VERSION`, `Sparkbars`, `HBar`, `Segmented`, `LTDiff`.
- `prototype/tokens.css` — **Design-Tokens, Stack-neutral, direkt übernehmbar.**
- `prototype/design-canvas.jsx`, `prototype/tweaks-panel.jsx` — Prototyp-Hülle,
  **nicht** in die echte App übernehmen.
