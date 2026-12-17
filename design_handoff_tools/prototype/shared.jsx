/* Shared sample data + tiny building blocks, attached to window. */

// Tags actually visible in the screenshot (kept verbatim) ------------
const TAGS_INCLUDED = [
  "ableitung-position", "angabe", "bedeutung", "beleg-typ", "beleg-zeit",
  "bestimmungsteil", "bildunterschrift", "erklaerung", "etymologie-position",
  "kursiv", "lautung-position", "lemma", "lemma-form", "lemma-referenz",
  "lemma-variante", "literatur-quelle", "name-linne", "name-typ", "phrase-typ",
  "phraseologie-typ", "pragmatik", "recte", "sammlung-quelle", "such-lemma",
  "verbreitung-angabe", "verweis", "verweis-abb", "volkskunde-position", "zusatz",
];
const TAGS_EXCLUDED = [
  "autor", "beleg-kontext", "beleg-region", "beleg-text",
  "hoch", "kompositum", "titel", "werk",
];

// Result rows (verbatim from screenshot)
const RESULTS = [
  { file: "a-.xml",     dir: "A", line: 46,  tag: "bedeutung",  found: "vergeßlich",      sugg: "vergesslich",  context: "'vergeßlich'",                  print: "BWB Bd. 1, H. 1" },
  { file: "a-.xml",     dir: "A", line: 58,  tag: "verweis",    found: "färbig",           sugg: "farbig",       context: "färbig",                        print: "BWB Bd. 1, H. 1" },
  { file: "Aar.xml",    dir: "A", line: 19,  tag: "name-linne", found: "Circus",           sugg: "Zirkus",       context: "Circus",                        print: "BWB Bd. 1, H. 1" },
  { file: "Aast.xml",   dir: "A", line: 143, tag: "beleg-typ",  found: "blöde",            sugg: "blöd",         context: "faul, blöde, stinkend",         print: "BWB Bd. 1, H. 1" },
  { file: "ab.xml",     dir: "A", line: 805, tag: "bedeutung",  found: "zugrunde",         sugg: "zu Grunde",    context: "‘wirtschaftlich zugrunde richten’", print: "BWB Bd. 1, H. 1" },
  { file: "abbatzen.xml", dir: "A", line: 72,  tag: "bedeutung",  found: "photographieren", sugg: "fotografieren", context: "photographieren",              print: "BWB Bd. 1, H. 8" },
  { file: "abbinden.xml", dir: "A", line: 117, tag: "bedeutung",  found: "Schluß",         sugg: "Schluss",      context: "mit jmdm Schluß machen",        print: "BWB Bd. 2, H. 13" },
  { file: "Abbiß.xml",  dir: "A", line: 14,  tag: "verweis",    found: "Biß",              sugg: "Biss",         context: "Biß",                           print: "BWB Bd. 2, H. 13" },
  { file: "Abbiß.xml",  dir: "A", line: 18,  tag: "such-lemma", found: "Abbiß",            sugg: "Abbiss",       context: "Abbiß",                         print: "BWB Bd. 2, H. 13" },
  { file: "Ablaß.xml",  dir: "A", line: 22,  tag: "lemma-form", found: "Ablaß",            sugg: "Ablass",       context: "Ablaß",                         print: "BWB Bd. 2, H. 13" },
  { file: "Abriß.xml",  dir: "A", line: 31,  tag: "lemma",      found: "Abriß",            sugg: "Abriss",       context: "Abriß der Geschichte",          print: "BWB Bd. 2, H. 13" },
  { file: "Abscheu.xml", dir: "A", line: 9,   tag: "bedeutung",  found: "muß",             sugg: "muss",         context: "man muß sich abwenden",         print: "BWB Bd. 2, H. 14" },
];

// Stats used by mini-charts -----------------------------------------
const STATS = {
  total: 399,
  byRule: [
    { name: "ß → ss",        count: 187, pct: 47 },
    { name: "ph → f",        count:  64, pct: 16 },
    { name: "Getrennt",      count:  58, pct: 15 },
    { name: "Fremdwort",     count:  52, pct: 13 },
    { name: "Sonstige",      count:  38, pct: 10 },
  ],
  byTag: [
    { name: "bedeutung",    count: 124 },
    { name: "verweis",      count:  78 },
    { name: "lemma-form",   count:  54 },
    { name: "such-lemma",   count:  42 },
    { name: "beleg-typ",    count:  38 },
    { name: "name-linne",   count:  24 },
    { name: "andere",       count:  39 },
  ],
  byVolume: [
    { name: "Bd. 1, H. 1",  count: 62 },
    { name: "Bd. 1, H. 8",  count: 41 },
    { name: "Bd. 2, H. 13", count: 88 },
    { name: "Bd. 2, H. 14", count: 47 },
    { name: "Bd. 3, H. 17", count: 73 },
    { name: "Bd. 3, H. 21", count: 56 },
    { name: "Bd. 4, H. 25", count: 32 },
  ],
  durationMs: 4170,
  filesScanned: 3842,
  bytesScanned: "147 MB",
};

// Nav menu ----------------------------------------------------------
const MENU = [
  { group: "Start", items: [
    { id: "intro", label: "Einführung" },
    { id: "data",  label: "Daten" },
  ]},
  { group: "XML", items: [
    { id: "validator", label: "XML/TL0 Validator" },
    { id: "structure", label: "Strukturanalyse" },
    { id: "pathfinder", label: "Tag- und Pfadsuche" },
    { id: "content",   label: "Inhalt / Leere Tags" },
    { id: "unique",    label: "Einmaligkeit" },
    { id: "nesting",   label: "Verschachtelung" },
  ]},
  { group: "Stil und Schreibung", items: [
    { id: "stats",     label: "Anzahl und Länge" },
    { id: "spelling",  label: "Alte Rechtschreibung", active: true },
  ]},
  { group: "LLM", items: [
    { id: "chat",      label: "Chat" },
    { id: "ocr",       label: "Texterkennung (OCR)" },
    { id: "settings",  label: "LLM-Einstellungen" },
  ]},
];

// Icons: lucide (https://lucide.dev, ISC-Lizenz) ---------------------
// Verbindlich für alle Tools ist lucide (siehe KONVENTIONEN.md). Damit der
// Prototyp ohne Build läuft, stehen die benötigten Icons hier als Daten
// (aus lucide-react 1.46.0). Links der Name im Prototyp, rechts der lucide-Name;
// im echten Code direkt importieren: import { Search } from "lucide-react".
const LT_LUCIDE = {
  search:    [["path", {d: "m21 21-4.34-4.34"}], ["circle", {cx: "11", cy: "11", r: "8"}]], // search
  chevron:   [["path", {d: "m9 18 6-6-6-6"}]], // chevron-right
  chevDown:  [["path", {d: "m6 9 6 6 6-6"}]], // chevron-down
  plus:      [["path", {d: "M5 12h14"}], ["path", {d: "M12 5v14"}]], // plus
  x:         [["path", {d: "M18 6 6 18"}], ["path", {d: "m6 6 12 12"}]], // x
  check:     [["path", {d: "M20 6 9 17l-5-5"}]], // check
  download:  [["path", {d: "M12 15V3"}], ["path", {d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}], ["path", {d: "m7 10 5 5 5-5"}]], // download
  upload:    [["path", {d: "M12 3v12"}], ["path", {d: "m17 8-5-5-5 5"}], ["path", {d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}]], // upload
  play:      [["path", {d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]], // play
  filter:    [["path", {d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z"}]], // funnel
  sun:       [["circle", {cx: "12", cy: "12", r: "4"}], ["path", {d: "M12 2v2"}], ["path", {d: "M12 20v2"}], ["path", {d: "m4.93 4.93 1.41 1.41"}], ["path", {d: "m17.66 17.66 1.41 1.41"}], ["path", {d: "M2 12h2"}], ["path", {d: "M20 12h2"}], ["path", {d: "m6.34 17.66-1.41 1.41"}], ["path", {d: "m19.07 4.93-1.41 1.41"}]], // sun
  moon:      [["path", {d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]], // moon
  settings:  [["path", {d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}], ["circle", {cx: "12", cy: "12", r: "3"}]], // settings
  grid:      [["rect", {width: "7", height: "7", x: "3", y: "3", rx: "1"}], ["rect", {width: "7", height: "7", x: "14", y: "3", rx: "1"}], ["rect", {width: "7", height: "7", x: "14", y: "14", rx: "1"}], ["rect", {width: "7", height: "7", x: "3", y: "14", rx: "1"}]], // layout-grid
  table:     [["path", {d: "M12 3v18"}], ["rect", {width: "18", height: "18", x: "3", y: "3", rx: "2"}], ["path", {d: "M3 9h18"}], ["path", {d: "M3 15h18"}]], // table
  file:      [["path", {d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}], ["path", {d: "M14 2v5a1 1 0 0 0 1 1h5"}]], // file
  folder:    [["path", {d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"}]], // folder
  book:      [["path", {d: "M12 5v16"}], ["path", {d: "M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z"}]], // book-open
  flask:     [["path", {d: "M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"}], ["path", {d: "M6.453 15h11.094"}], ["path", {d: "M8.5 2h7"}]], // flask-conical
  command:   [["path", {d: "M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"}]], // command
  bolt:      [["path", {d: "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z"}]], // zap
  refresh:   [["path", {d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}], ["path", {d: "M21 3v5h-5"}], ["path", {d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}], ["path", {d: "M8 16H3v5"}]], // refresh-cw
  dot:       [["circle", {cx: "12", cy: "12", r: "1"}]], // dot
  diamond:   [["path", {d: "M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z"}]], // diamond
  sparkle:   [["path", {d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}]], // sparkle
  pin:       [["path", {d: "M12 17v5"}], ["path", {d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"}]], // pin
  panelL:    [["rect", {width: "18", height: "18", x: "3", y: "3", rx: "2"}], ["path", {d: "M9 3v18"}]], // panel-left
  panelR:    [["rect", {width: "18", height: "18", x: "3", y: "3", rx: "2"}], ["path", {d: "M15 3v18"}]], // panel-right
  panelB:    [["rect", {width: "18", height: "18", x: "3", y: "3", rx: "2"}], ["path", {d: "M3 15h18"}]], // panel-bottom
  panelT:    [["rect", {width: "18", height: "18", x: "3", y: "3", rx: "2"}], ["path", {d: "M3 9h18"}]], // panel-top
  layers:    [["path", {d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}], ["path", {d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}], ["path", {d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]], // layers
  menu:      [["path", {d: "M4 5h16"}], ["path", {d: "M4 12h16"}], ["path", {d: "M4 19h16"}]], // menu
  chart:     [["path", {d: "M3 3v16a2 2 0 0 0 2 2h16"}], ["path", {d: "M18 17V9"}], ["path", {d: "M13 17V5"}], ["path", {d: "M8 17v-3"}]], // chart-column
};

function LTIcon({ name, size = 14, stroke = "currentColor", strokeWidth = 2, style }) {
  const node = LT_LUCIDE[name];
  if (!node) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke}
         strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
         style={{ display: "inline-block", flexShrink: 0, ...style }}>
      {node.map(([tag, attrs], i) => React.createElement(tag, { key: i, ...attrs }))}
    </svg>
  );
}

// LexoTerm-Logo ------------------------------------------------------
// Identisch mit assets/lexoterm_logo.svg. Im echten Code die Datei einbinden
// (<img src="/lexoterm_logo.svg">), nicht nachzeichnen.
function LTLogo({ size = 18, style }) {
  const id = React.useId();
  return (
    <svg width={size} height={size} viewBox="0 0 46 46" fill="none"
         style={{ display: "inline-block", flexShrink: 0, ...style }}>
      <rect x="22.6274" width="32" height="32" rx="5" transform="rotate(45 22.6274 0)" fill={`url(#${id})`}/>
      <path d="M14.1173 21.2144C13.3364 21.9954 13.3363 23.2618 14.1173 24.0428L21.0392 30.9647L18.8806 33.1233C18.0995 33.9042 16.8331 33.9043 16.0522 33.1233L6.97163 24.0428C6.19064 23.2618 6.19077 21.9954 6.97163 21.2144L21.2132 6.97281C21.9943 6.19176 23.2606 6.19176 24.0416 6.97281L26.2002 9.13142L14.1173 21.2144Z" fill="#003835"/>
      <path d="M31.1376 24.0422C31.9185 23.2612 31.9186 21.9948 31.1376 21.2138L24.2156 14.2919L26.3743 12.1333C27.1553 11.3524 28.4217 11.3523 29.2027 12.1333L38.2832 21.2138C39.0642 21.9948 39.0641 23.2611 38.2832 24.0422L24.0416 38.2838C23.2606 39.0648 21.9943 39.0648 21.2132 38.2838L19.0546 36.1252L31.1376 24.0422Z" fill="#003835"/>
      <defs>
        <linearGradient id={id} x1="29.1878" y1="32" x2="49.6425" y2="1.04094" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6D8D3A"/>
          <stop offset="1" stopColor="#D9FF9C"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

// Versionsnummer (rechts in der Statuszeile) --------------------------
// Im echten Code nie hartkodieren: einzige Quelle ist package.json bzw.
// pyproject.toml, z.B. per Vite `define: { __APP_VERSION__: JSON.stringify(pkg.version) }`.
const LT_VERSION = "0.1.0";

// Mini chart primitives --------------------------------------------
function Sparkbars({ data, max, color = "var(--lt-primary)", width = 120, height = 28, gap = 2,
                    interactive = false, activeIndex = null, onSelect }) {
  const [hover, setHover] = React.useState(null);
  const m = max ?? Math.max(...data.map(d => d.count));
  const bw = (width - gap * (data.length - 1)) / data.length;
  const totalC = data.reduce((s, d) => s + d.count, 0);
  const tip = hover != null ? hover : null;
  return (
    <div style={{ position: "relative", display: "inline-block", lineHeight: 0 }}>
      <svg width={width} height={height} style={{ display: "block", overflow: "visible" }}>
        {data.map((d, i) => {
          const h = Math.max(2, (d.count / m) * height);
          const isActive = activeIndex === i;
          const isHover = hover === i;
          const faded = (activeIndex != null && !isActive) || (hover != null && !isHover);
          return <rect key={i}
            x={i * (bw + gap)} y={height - h}
            width={bw} height={h}
            fill={color}
            opacity={faded ? 0.26 : (isActive || isHover ? 1 : 0.85)}
            rx={1}
            style={{ transition: "opacity .1s" }} />;
        })}
        {interactive && data.map((d, i) => (
          <rect key={"hit" + i}
            x={i * (bw + gap)} y={0} width={bw} height={height}
            fill="transparent"
            style={{ cursor: "pointer" }}
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
            onClick={onSelect ? () => onSelect(i) : undefined} />
        ))}
      </svg>
      {interactive && tip != null && (
        <SparkTip d={data[tip]} totalC={totalC} x={tip * (bw + gap) + bw / 2}/>
      )}
    </div>
  );
}

function SparkTip({ d, totalC, x }) {
  const pct = d.pct != null ? d.pct : Math.round((d.count / totalC) * 100);
  return (
    <div style={{
      position: "absolute",
      left: x, bottom: "calc(100% + 6px)",
      transform: "translateX(-50%)",
      background: "var(--lt-fg-1)", color: "var(--lt-bg-0)",
      padding: "4px 8px", borderRadius: "var(--lt-r-sm)",
      fontSize: 11, fontFamily: "var(--lt-font-sans)",
      whiteSpace: "nowrap", pointerEvents: "none",
      boxShadow: "var(--lt-shadow-pop)", zIndex: 50, lineHeight: 1.3,
    }}>
      <span style={{ fontWeight: 600 }}>{d.name}</span>
      <span style={{ opacity: 0.7 }}> · {d.count} · {pct}%</span>
    </div>
  );
}

function HBar({ value, max, color = "var(--lt-primary)", track = "var(--lt-bg-2)", height = 4, radius = 2 }) {
  const w = Math.max(2, (value / max) * 100);
  return (
    <div style={{
      height, background: track, borderRadius: radius, overflow: "hidden",
      width: "100%",
    }}>
      <div style={{ width: `${w}%`, height: "100%", background: color, borderRadius: radius }} />
    </div>
  );
}

// LT diff: highlight character differences between two strings -----
function LTDiff({ a, b }) {
  // Render `b` with chars that differ from `a` underlined.
  // Very small simple diff: align by index.
  const out = [];
  const len = Math.max(a.length, b.length);
  for (let i = 0; i < len; i++) {
    const ch = b[i] || "";
    const same = a[i] === b[i];
    out.push(
      <span key={i} style={{
        background: same ? "transparent" : "var(--lt-primary-soft)",
        color: same ? "inherit" : "var(--lt-primary)",
        borderRadius: 2, padding: same ? 0 : "0 1px",
      }}>{ch}</span>
    );
  }
  return <span style={{ fontFamily: "var(--lt-font-mono)" }}>{out}</span>;
}

// Segmented control (two/three short options) ----------------------
function Segmented({ options, value, onChange }) {
  return (
    <div style={{
      display: "inline-flex",
      padding: 2,
      gap: 2,
      background: "var(--lt-bg-2)",
      border: "1px solid var(--lt-line-1)",
      borderRadius: "var(--lt-r-sm)",
    }}>
      {options.map((opt) => {
        const active = opt === value;
        return (
          <button
            key={opt}
            onClick={onChange ? () => onChange(opt) : undefined}
            style={{
              appearance: "none",
              border: "none",
              cursor: onChange ? "pointer" : "default",
              font: "inherit",
              fontSize: 12,
              fontWeight: active ? 600 : 500,
              padding: "3px 12px",
              borderRadius: "calc(var(--lt-r-sm) - 2px)",
              background: active ? "var(--lt-bg-0)" : "transparent",
              color: active ? "var(--lt-fg-1)" : "var(--lt-fg-3)",
              boxShadow: active ? "var(--lt-shadow-sm, 0 1px 2px rgba(0,0,0,0.08))" : "none",
            }}
          >{opt}</button>
        );
      })}
    </div>
  );
}

Object.assign(window, {
  LT_TAGS_INCLUDED: TAGS_INCLUDED,
  LT_TAGS_EXCLUDED: TAGS_EXCLUDED,
  LT_RESULTS: RESULTS,
  LT_STATS: STATS,
  LT_MENU: MENU,
  LT_VERSION,
  LTIcon, LTLogo, Sparkbars, HBar, LTDiff, Segmented,
});
