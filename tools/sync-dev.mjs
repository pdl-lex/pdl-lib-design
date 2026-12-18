#!/usr/bin/env node
// Überträgt den gemeinsamen Teil von templates/dev.py in die dev.py aller Repos aus drift.json.
// Der Teil oberhalb der Markierung (SERVICES, je Repo) bleibt, wie er ist.
//
//   node tools/sync-dev.mjs          übertragen
//   node tools/sync-dev.mjs --dry    nur anzeigen, welche Repos sich ändern würden
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LIB = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const REPOS = resolve(LIB, "..");
const cfg = JSON.parse(readFileSync(join(LIB, "tools", "drift.json"), "utf8"));
const mark = cfg.sections.dev;
const dry = process.argv.includes("--dry");

const split = (text, file) => {
  const lines = text.replaceAll("\r\n", "\n").split("\n");
  const i = lines.findIndex((l) => l.startsWith(mark));
  if (i < 0) throw new Error(`${file}: Markierung „${mark}“ fehlt`);
  return [lines.slice(0, i).join("\n"), lines.slice(i).join("\n")];
};

const [, common] = split(readFileSync(join(LIB, cfg.templates.dev), "utf8"), cfg.templates.dev);
let changed = 0;
for (const [tool, entry] of Object.entries(cfg.tools)) {
  if (!entry.dev) continue;
  const file = join(REPOS, tool, entry.dev);
  if (!existsSync(file)) { console.log(`  ${tool}: ${entry.dev} fehlt (Vorlage von Hand kopieren und SERVICES anpassen)`); continue; }
  const [head, old] = split(readFileSync(file, "utf8"), file);
  if (old === common) continue;
  changed++;
  console.log(`  ${tool}: ${dry ? "würde aktualisiert" : "aktualisiert"}`);
  if (!dry) writeFileSync(file, `${head}\n${common}`);
}
console.log(changed ? `${changed} Repo(s).` : "Alle dev.py auf dem Stand der Vorlage.");
