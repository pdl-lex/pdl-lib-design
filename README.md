# pdl-lib-design

Design-Grundlagen für die LexoTerm-Werkzeuge und -Register der BAdW.

| Ordner | Inhalt |
|---|---|
| [`design_handoff_tools/`](design_handoff_tools/) | Werkzeug-Oberfläche (Workbench-Layout: Modul-Rail, Konfigurator, Ergebnis-Panel, Befehlspalette, Statuszeile) |
| [`design_handoff_register/`](design_handoff_register/) | Register-Oberfläche (am Beispiel des Fischer-Registers) |

**Verbindlich für alle Oberflächen: [KONVENTIONEN.md](KONVENTIONEN.md)** (Statuszeile, Versionsnummer,
Icons aus lucide, Logo und Favicon, lokale Schriften, Befehlspalette, Datenschutz, Info-Seite).
Die Konventionen gehen den Handoffs vor. Wenn sich in einem Tool eine Konvention ändert, wird sie hier nachgezogen.

| Weitere Ordner | Inhalt |
|---|---|
| [`src/`](src/) | Quellcode des Pakets: `Icon`, `ICONS`, `Logo`, `useIsMobile`, `kc()`, `PinnablePanel`, `AppHeader`, `CommandPalette`, `StatusBar`, `MobileWorkbench`, Komponenten (`ui.tsx`, `widgets.tsx`) |
| [`css/`](css/) | `tokens.css` (maßgebliche Fassung), `fonts.css` (erzeugt) |
| [`dist/`](dist/) | gebautes Paket (`.js`, `.d.ts`), eingecheckt |
| [`assets/`](assets/) | `lexoterm_logo.svg`, `favicon.ico`: in `public/` jedes Tools |
| [`tools/`](tools/) | `fonts-css.mjs` (erzeugt `css/fonts.css`), `check-drift.mjs` + `drift.json` (Abweichungsprüfung), `sync-dev.mjs` (überträgt `templates/dev.py`) |
| [`templates/`](templates/) | `dev.py`: Startskript für jedes Repo, siehe [KONVENTIONEN.md](KONVENTIONEN.md) §15 |
| [`licenses/`](licenses/) | Lizenztexte der Fremdkomponenten, siehe [THIRD_PARTY.md](THIRD_PARTY.md) |

Jeder Handoff-Ordner enthält ein README mit der Beschreibung, `prototype/` mit einem HTML-Prototyp
und `tokens.css` (Design-Tokens, hell und dunkel) sowie Referenz-Screenshots.

Die Prototypen sind **Design-Referenzen, kein Produktionscode**. Sie laden React, Babel und die
Noto-Schriften zur Laufzeit von CDNs (unpkg, Google Fonts) und sind nur zum Ansehen gedacht.

## Paket `@pdl-lex/design`

Die React-Tools binden das Repo als npm-Paket mit fester Version direkt aus GitHub ein, über das
Archiv des Tags (keine npm-Registry, kein `git` im Docker-Image nötig, Prüfsumme im Lockfile):

```sh
npm install https://github.com/pdl-lex/pdl-lib-design/archive/refs/tags/v0.1.0.tar.gz
```

Nicht `github:pdl-lex/pdl-lib-design#…`: Das schreibt `git+ssh://` ins Lockfile, und `npm ci` braucht
dann `git` und einen SSH-Schlüssel, die es in `node:24-slim` (Dokploy-Build) nicht gibt.

```tsx
// main.tsx
import '@pdl-lex/design/fonts.css'
import '@pdl-lex/design/tokens.css'
import './styles/tokens.local.css'   // optional: einzelne Variablen überschreiben

// im Code
import { Icon, Logo, useIsMobile, kc } from '@pdl-lex/design'
<Icon name="search" />                // Handoff-Name → lucide
<Icon icon={Spline} />                // lucide-Icon direkt (nur in diesem Tool)
```

**Komponenten** (seit v0.3.0, zusammengeführt aus dictgraph, stopword und sgpredict):
- `widgets.tsx`: `Sparkbars`, `HBar`, `Progress`, `Diff`, `Segmented`, `Kbd`
- `ui.tsx`: `Card`, `Panel`, `SectionFold`, `PrimaryButton`, `GhostButton`, `IconButton`, `Field`,
  `TextInput`, `TextArea`, `NumberInput`, `Select`, `Toggle`, `Checkbox`, `RangeSlider`, `MonoBadge`,
  `Badge`, `Pill`, `Callout`, `Eyebrow`, `EmptyState`, `Dialog`, `FilePicker` sowie die Stil-Objekte
  `cardStyle` und `inputStyle`
- `overlay.tsx` (seit v0.4.0, für adlorg ohne Mantine): `Tooltip`, `Menu` mit `MenuItem`,
  `MenuLabel`, `MenuDivider`, `Drawer`
- seit v0.5.0 (für ocrpipeline ohne eigene `Controls.tsx`): Buttons mit `size="sm"` und
  Lucide-Icon, `GhostButton` weiß statt grau, `NumberInput nullable` (leer = `null`),
  `Toggle hint`, `Segmented` mit Zahlenwerten und `title` je Option
- seit v0.6.0: `AppHeader` (gemeinsame Kopfzeile, kürzt bei Platzmangel selbst, KONVENTIONEN §16)
  mit `HeaderButton` und dem Stil `squareBtn` für Knöpfe in der rechten Gruppe
- seit v0.7.0: `CommandPalette` mit `workbenchCommands()` (einheitliche Einträge für Anordnung,
  Anheften, Hell/Dunkel) und `usePaletteHotkey()` (KONVENTIONEN §6); `StatusBar` mit `StatusItem`
  und `StatusDot` (KONVENTIONEN §1); Icon `language` (Sprachwechsel)
- seit v0.7.1: `<Menu header>` in der Höhe der Kopfzeilen-Knöpfe; Befehlspalette steht in der rechten
  Gruppe des `AppHeader` immer zuerst
- seit v0.7.2: gelöste `PinnablePanel` öffnen auch per Antippen und schließen bei Druck außerhalb
- seit v0.7.3: Hell/Dunkel-Knopf im `AppHeader` zeigt das Ziel (hell → Mond, dunkel → Sonne)
- seit v0.7.4: feste Reihenfolge rechts im `AppHeader`, Sprachwahl (`actions`) steht nach Hell/Dunkel;
  Icon `center` (Ansicht zentrieren)
- seit v0.8.0: `TextPage` (Rahmen für Textseiten), `InfoPage`/`InfoSummary` (Informationen, KONVENTIONEN §8), `Endpoint`, `CodeBlock`,
  `ApiSummary` (API-Referenz, §19), `RailFoot` (unterster Block der Navigation, §13), `useToolRoute`
  und `useLanguage` (Adressen und `?lang=`, §18); Icon `copy`
- seit v0.9.0: Mobil-Ansicht bis 640 px (KONVENTIONEN §20): `MobileWorkbench` (Kopf, Menü, Spalte, Statuszeile),
  `MobileParams`, `MobileFill`, `MobileCards` (Karten statt Tabelle), `useStackOrder`

Schaltflächen und Verweise: was eine Aktion auslöst, ist ein Button mit Rand und Hintergrund,
blaue Textlinks nur für Navigation — siehe [KONVENTIONEN.md](KONVENTIONEN.md) §14.

Alle Farben über `--lt-*`. Wer einen Baustein anders braucht, baut im Tool einen eigenen.
Werkzeugspezifisches bleibt im Tool (z. B. die AG-Grid-Tabelle von sgpredict).

`lexoterm_logo.svg` und `favicon.ico` gehören in `public/` des Tools (`Logo` lädt die Datei von dort,
`index.html` das Favicon); sie liegen unter `node_modules/@pdl-lex/design/assets/`.
Voraussetzung: React ≥ 18 und Vite.

**Neue Version:** Quelle in `src/` oder `css/tokens.css` ändern, `npm run build` (erzeugt `dist/` und
`css/fonts.css`, beides wird eingecheckt), Version in `package.json` erhöhen, committen, Tag `vX.Y.Z`
setzen und pushen. In den Tools: `npm install https://github.com/pdl-lex/pdl-lib-design/archive/refs/tags/vX.Y.Z.tar.gz`.
**Abweichungen prüfen:** `npm run check` (siehe [KONVENTIONEN.md](KONVENTIONEN.md) §11).

## Lizenz

Quellcode und Dokumentation: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/),
© 2026 Wolfgang Huang, Bayerische Akademie der Wissenschaften.
Ausnahmen (Daten, Logo, Fremdkomponenten) stehen in [`LICENSE`](LICENSE) und [`THIRD_PARTY.md`](THIRD_PARTY.md).
