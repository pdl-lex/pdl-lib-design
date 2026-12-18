#!/usr/bin/env node
// Prüft, wie weit die kopierten Design-Dateien der Tools von pdl-lib-design abweichen.
//
//   node tools/check-drift.mjs                      Übersicht
//   node tools/check-drift.mjs --diff pdl-lt-vsv tokens
//                                                   Diff Vorlage → Tool
//   node tools/check-drift.mjs --diff pdl-lt-stopword widgets pdl-lt-dictgraph
//                                                   Diff zweier Tools (für Dateien ohne Vorlage)
//
// Zuordnung und Ausnahmen stehen in tools/drift.json. Die Repos liegen neben pdl-lib-design.
// Vorlagen mit Eintrag in "sections" (z. B. dev.py) haben oben einen Teil je Repo: Verglichen wird
// nur der Teil ab der Zeile, die mit der dort angegebenen Markierung beginnt.
// Dateien mit Vorlage (templates): Jede Abweichung ohne Eintrag in "exceptions" ist ein Fehler,
// dann endet das Skript mit Code 1. Dateien ohne Vorlage (families): Das Skript zeigt nur, welche
// Tools dieselbe Fassung haben. Sie zählen nicht als Fehler.
import { readFileSync, existsSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LIB = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const REPOS = resolve(LIB, "..");
const cfg = JSON.parse(readFileSync(join(LIB, "tools", "drift.json"), "utf8"));

const short = (tool) => tool.replace(/^pdl-(lt|lib|register)-|^pdl-/, "");
const paths = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);
// Textdateien ohne CR vergleichen: CRLF ist keine inhaltliche Abweichung (wird aber markiert).
const BINARY = /\.(ico|png|woff2?)$/i;
const read = (file) => {
  const buf = readFileSync(file);
  return BINARY.test(file) ? buf : buf.toString("utf8").replaceAll("\r\n", "\n");
};
// Bei Vorlagen mit Markierung nur den gemeinsamen Teil (ab der Markierung, sonst leer).
const section = (id, text) => {
  const mark = cfg.sections?.[id];
  if (!mark || Buffer.isBuffer(text)) return text;
  const i = text.split("\n").findIndex((l) => l.startsWith(mark));
  return i < 0 ? "" : text.split("\n").slice(i).join("\n");
};
const hash = (file, id) => createHash("sha1").update(section(id, read(file))).digest("hex");
// Für numstat/diff: bei Vorlagen mit Markierung eine Datei mit nur dem gemeinsamen Teil.
let tmp;
const cmpFile = (file, id) => {
  if (!cfg.sections?.[id]) return file;
  tmp ??= mkdtempSync(join(tmpdir(), "drift-"));
  const out = join(tmp, relative(REPOS, file).replaceAll(/[\\/]/g, "__"));
  writeFileSync(out, section(id, read(file)));
  return out;
};
const crlf = (file) => (!BINARY.test(file) && readFileSync(file).includes("\r\n") ? " CRLF" : "");
const lineCount = (file) => (read(file).match(/\n/g) || []).length;
const exception = (tool, id) => cfg.exceptions.find((e) => e.tool === tool && e.file === id);

// Geänderte Zeilen (+/−) zwischen zwei Dateien, über git diff --no-index.
function numstat(a, b) {
  const r = spawnSync("git", ["diff", "--no-index", "--ignore-cr-at-eol", "--numstat", "--", a, b], { encoding: "utf8" });
  const m = /^(\d+|-)\t(\d+|-)/m.exec(r.stdout || "");
  return m ? (m[1] === "-" ? "binär" : `+${m[1]} −${m[2]}`) : "?";
}

function showDiff(a, b) {
  const rel = (f) => relative(REPOS, f).replaceAll("\\", "/");
  const r = spawnSync("git", ["diff", "--no-index", "--ignore-cr-at-eol", "--", rel(a), rel(b)],
                      { stdio: "inherit", cwd: REPOS });
  process.exit(r.status === 1 ? 0 : r.status ?? 1);
}

// ── --diff ────────────────────────────────────────────────────────────────────
const argv = process.argv.slice(2);
if (argv[0] === "--diff") {
  const [, tool, id, other] = argv;
  const mine = paths(cfg.tools[tool]?.[id])[0];
  if (!mine) { console.error(`${tool}: kein Eintrag „${id}“ in drift.json`); process.exit(2); }
  const base = other ? join(REPOS, other, paths(cfg.tools[other]?.[id])[0] ?? "")
                     : cfg.templates[id] && join(LIB, cfg.templates[id]);
  if (!base) { console.error(`„${id}“ hat keine Vorlage: zweites Tool angeben`); process.exit(2); }
  showDiff(cmpFile(base, id), cmpFile(join(REPOS, tool, mine), id));
}

// ── Übersicht ─────────────────────────────────────────────────────────────────
const tools = Object.keys(cfg.tools).filter((t) => {
  if (existsSync(join(REPOS, t))) return true;
  console.log(`(${t} liegt nicht neben pdl-lib-design, übersprungen)`);
  return false;
});
const problems = [];

console.log("\nVorlagen (Abweichung ohne Ausnahme = Fehler)\n");
for (const [id, tpl] of Object.entries(cfg.templates)) {
  const tplFile = join(LIB, tpl);
  const ref = hash(tplFile, id);
  const cells = [];
  for (const tool of tools) {
    const list = paths(cfg.tools[tool][id]);
    if (!list.length) { cells.push(`${short(tool)} –`); continue; }
    for (const p of list) {
      const f = join(REPOS, tool, p);
      const label = list.length > 1 ? `${short(tool)}:${p}` : short(tool);
      if (!existsSync(f)) { cells.push(`${label} FEHLT`); problems.push(`${tool}/${p} fehlt`); continue; }
      if (hash(f, id) === ref) { cells.push(`${label} ✓${crlf(f)}`); continue; }
      const ex = exception(tool, id);
      cells.push(`${label} ${ex ? "⚑" : "✗"} (${numstat(cmpFile(tplFile, id), cmpFile(f, id))})${crlf(f)}`);
      if (!ex) problems.push(`${tool}/${p} weicht von ${tpl} ab`);
    }
  }
  console.log(`  ${id.padEnd(9)} ${cells.join("   ")}`);
}

console.log("\nOhne Vorlage: Fassungen je Datei (A = häufigste)\n");
for (const [id, desc] of Object.entries(cfg.families)) {
  const groups = new Map();   // hash → [{tool, file}]
  for (const tool of tools) {
    for (const p of paths(cfg.tools[tool][id])) {
      const f = join(REPOS, tool, p);
      if (!existsSync(f)) { problems.push(`${tool}/${p} fehlt`); continue; }
      const h = hash(f);
      if (!groups.has(h)) groups.set(h, []);
      groups.get(h).push({ tool, file: f });
    }
  }
  if (!groups.size) continue;
  const sorted = [...groups.values()].sort((a, b) => b.length - a.length);
  console.log(`  ${id} · ${desc} · ${sorted.length} Fassung${sorted.length > 1 ? "en" : ""}`);
  sorted.forEach((g, i) => {
    const letter = String.fromCharCode(65 + i);
    const lines = lineCount(g[0].file);
    const vsA = i === 0 ? "" : `, zu A ${numstat(sorted[0][0].file, g[0].file)}`;
    const who = g.map(({ tool, file }) => short(tool) + crlf(file) + (exception(tool, id) ? " ⚑" : "")).join(", ");
    console.log(`     ${letter} (${lines} Z.${vsA}): ${who}`);
  });
}

console.log("\nPaket @pdl-lex/design (Eintrag \"package\" in drift.json)\n");
for (const tool of tools) {
  const pj = cfg.tools[tool].package;
  if (!pj) continue;
  const f = join(REPOS, tool, pj);
  if (!existsSync(f)) { problems.push(`${tool}/${pj} fehlt`); continue; }
  const pkg = JSON.parse(readFileSync(f, "utf8"));
  const spec = { ...pkg.dependencies, ...pkg.devDependencies }["@pdl-lex/design"];
  const ver = spec ? (/v(\d+\.\d+\.\d+)/.exec(spec)?.[1] ?? spec) : null;
  console.log(`  ${short(tool).padEnd(16)} ${ver ? "v" + ver : "– (noch Kopien)"}`);
  if (spec && !/^https:\/\/github\.com\/pdl-lex\/pdl-lib-design\/archive\/refs\/tags\//.test(spec))
    problems.push(`${tool}: @pdl-lex/design nicht über das Tag-Archiv eingebunden (${spec})`);
}

const used = cfg.exceptions.filter((e) => tools.includes(e.tool));
if (used.length) {
  console.log("\nAusnahmen (⚑)\n");
  for (const e of used) console.log(`  ${short(e.tool)} · ${e.file}: ${e.reason}`);
}

if (problems.length) {
  console.log(`\n${problems.length} ungeklärte Abweichung(en):`);
  for (const p of problems) console.log(`  - ${p}`);
  console.log("→ angleichen oder mit Begründung in drift.json „exceptions“ eintragen.");
  process.exit(1);
}
console.log("\nKeine ungeklärten Abweichungen.");
