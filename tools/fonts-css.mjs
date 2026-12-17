#!/usr/bin/env node
// Erzeugt die lokale fonts.css (Noto Sans, Noto Sans Mono, Noto Serif) für ein React-Tool.
//
//   npm i @fontsource-variable/noto-sans @fontsource-variable/noto-sans-mono @fontsource-variable/noto-serif
//   node ../pdl-lib-design/tools/fonts-css.mjs > src/design/fonts.css
//   # main.tsx: import './design/fonts.css'
//
// Im Tool-Ordner ausführen (dort liegt node_modules/). Die Fontsource-Pakete nennen ihre
// Familien „Noto Sans Variable“ usw. tokens.css erwartet „Noto Sans“. Darum werden die
// @font-face-Regeln hier umbenannt, statt das Paket-CSS direkt einzubinden. Die woff2-Dateien
// bleiben im Paket (url('@fontsource-variable/…')), Vite kopiert sie beim Build nach dist/.
// Alle Zeichenbereiche (latin, latin-ext, griechisch, kyrillisch …) sind enthalten. Über
// unicode-range lädt der Browser nur, was auf der Seite vorkommt.
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const FAMILIES = [
  ["noto-sans", "Noto Sans", ["wght.css", "wght-italic.css"]],
  ["noto-sans-mono", "Noto Sans Mono", ["wght.css"]],
  ["noto-serif", "Noto Serif", ["wght.css", "wght-italic.css"]],
];

const out = [
  "/* Noto Sans, Noto Sans Mono, Noto Serif: lokal statt Google Fonts (SIL OFL 1.1).",
  "   Erzeugt mit pdl-lib-design/tools/fonts-css.mjs, nicht von Hand ändern. */",
  "",
];
for (const [pkg, family, files] of FAMILIES) {
  const dir = join("node_modules", "@fontsource-variable", pkg);
  if (!existsSync(dir)) {
    console.error(`fehlt: ${dir} (npm i @fontsource-variable/${pkg})`);
    process.exit(1);
  }
  const version = JSON.parse(readFileSync(join(dir, "package.json"), "utf8")).version;
  for (const file of files) {
    const css = readFileSync(join(dir, file), "utf8")
      .replaceAll(`font-family: '${family} Variable'`, `font-family: '${family}'`)
      .replaceAll("url(./files/", `url(@fontsource-variable/${pkg}/files/`);
    out.push(`/* ── @fontsource-variable/${pkg} ${version}, ${file} ── */`, css.trim(), "");
  }
}
process.stdout.write(out.join("\n"));
