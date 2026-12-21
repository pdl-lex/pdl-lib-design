/* Fischer-Register — Workbench-Pattern auf das Fischer'sche
   Schwäbische Wörterbuch angewandt.

   Layout (gleiches Grid wie VariantB):
   - Header: LexoTerm Tools / Register / Fischer
   - Icon-Rail: F (Fischer) aktiv, M (Meta-Register)
   - Parameter-Pane (links): Registerdetails des gewählten Eintrags
   - Ergebnis-Panel: Stat-Strip + filterbare Liste
   - Statuszeile: Gesamtanzahl der Einträge
*/

const IS_MAC_FR = typeof navigator !== "undefined" &&
  /mac/i.test(navigator.platform || navigator.userAgent || "");
function frKc(key) { return IS_MAC_FR ? `⌘${key}` : `Strg+${key}`; }

function frIconChip(active) {
  return {
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    width: 22, height: 20,
    background: active ? "var(--lt-bg-0)" : "transparent",
    color: active ? "var(--lt-fg-1)" : "var(--lt-fg-3)",
    border: "none", borderRadius: 3, cursor: "pointer",
    boxShadow: active ? "var(--lt-shadow-1)" : "none"
  };
}

// ── Beispieldaten: Buchstabe A des Fischer ──────────────────────────
const FR_ENTRIES = [
  { lemma: "Ab", wortart: "f.", typ: "Verweis", verweis: "Habe", seite: 2, spalte: "L" },
  { lemma: "ab-ackern", typ: "Eintrag", def: "„den Acker abräumen, fertig machen RDBuchau.", seite: 2, spalte: "L" },
  { lemma: "ab-äckere", sup: "n", typ: "Eintrag", def: "die zu hoch aufgebauten Ackerbeete flacher legen EwWöss.; das Gegentheil davon ist", seite: 2, spalte: "L" },
  { lemma: "ab-ängste", sup: "n", typ: "Eintrag", def: "Angst machen NTBeur.", seite: 2, spalte: "L" },
  { lemma: "ab-arbeite", sup: "n", typ: "Eintrag", def: "„abarbeiten", seite: 2, spalte: "L" },
  { lemma: "ab-äre", sup: "n", typ: "Eintrag", def: "", seite: 2, spalte: "L" },
  { lemma: "abarschen", typ: "Verweis", verweis: "abbaschen", seite: 2, spalte: "L" },
  { lemma: "abartet", typ: "Eintrag", def: "abgetragen von Kleidern Wz.", seite: 2, spalte: "L" },
  { lemma: "ab-äschere", sup: "n", typ: "Eintrag",
    def: "refl. sich a., sich abarbeiten, kümmerlich durchbringen RDErt. AUG. 7. Jedenfalls zu Asche, äscher.",
    rohtext: "ab-äschereⁿ ábǥšǝrǝ schw.: refl. sich a., sich abarbeiten, kümmerlich durchbringen RDErt. AUG. 7. Jedenfalls zu Asche, äscher.",
    seite: 2, spalte: "R" },
  { lemma: "ab-ätzen", typ: "Eintrag", def: "abfressen lassen. 1. † vom Abweiden eines Stückes Land. MMit dem Zugvich darauf getrieben und abgeätzt worden' BOE. 1587/ R. 420.", seite: 2, spalte: "R" },
  { lemma: "ab-bachen", wortart: "st.", typ: "Eintrag", def: "backen.", seite: 2, spalte: "R", dagger: true },
  { lemma: "ab-bailen", wortart: "schw.", typ: "Eintrag", def: "visieren, den Hohlraum eines Fasses o. a. Geschirrs bestimmen.", seite: 2, spalte: "R", dagger: true },
  { lemma: "abbaindt", typ: "Verweis", verweis: "Beund", seite: 2, spalte: "R" },
  { lemma: "ab-ba", sup: "n", typ: "Eintrag", def: "aus der Bahn; als Warnungsruf von Schlittenfahrern o.dgl. RD. Substantiviert: einen A. nehmeⁿ einen Anlauf zum Springen nehmen.", seite: 2, spalte: "R" },
  { lemma: "ab-bangle", sup: "n", typ: "Eintrag", def: "schwer drücken. Das Mutterschwein wird von dem stark gewordenen Jungen beim Saugen aⁿbangᵉlt EwSchrezh.", seite: 2, spalte: "R" },
  { lemma: "ab-basche", sup: "n", typ: "Eintrag", def: "1. intr.: fortgehen, abmarschieren, in roher Ausdrucksweise RDErt. — 2. trans.:", seite: 2, spalte: "R" },
  { lemma: "ab-battere", sup: "n", typ: "Eintrag", def: "abklopfen. Nur im Part. äbätor(a)t (äbätɔt TÜPfrd.): 1. von glatt herabhängenden, nicht faltigen Kleidern.", seite: 2, spalte: "R" },
  { lemma: "ab-baue", sup: "n", typ: "Eintrag", def: "aufhören zu bauen, Gebautes abreissen. 1. herunterkommen, sich dem Tod nähern AUG. 7. — 2. ablassen, aufhören o. ä.", seite: 3, spalte: "L" },
  { lemma: "abbausen", typ: "Verweis", verweis: "abbosen", seite: 3, spalte: "L" },
  { lemma: "ab-bedeute", sup: "n", typ: "Eintrag", def: "„Wenn si [Landstreicher] über Land gand Zuo den ainfaltigen Lüten, So kummend si in abbetüten Flaisch, Salz, Smalz und Käs' TNETZ 6361.", seite: 3, spalte: "L", dagger: true },
  { lemma: "ab-behaben", wortart: "schw.", typ: "Eintrag", def: "abgewinnen.", seite: 3, spalte: "L", dagger: true },
  { lemma: "ab-beine", sup: "n", typ: "Eintrag", def: "„abbeinen", seite: 3, spalte: "L" },
  { lemma: "ab-beisse", sup: "n", wortart: "st.", typ: "Eintrag", def: "abbeissen, wie nhd. Redensarten: Da beisst keiⁿ Maus keiⁿ Faden ab (weg), dabei bleibts, das ist vollkommen sicher.", seite: 3, spalte: "L" },
  { lemma: "ab-belle", sup: "n", typ: "Eintrag", def: "1. einen heftig abweisen, abschnauzen BUCK. — 2. eine Rede, ein Gebet odgl. in bellendem Ton vortragen AUG. 7.", seite: 3, spalte: "L" },
];

// Einträge je Buchstabe (Beispielverteilung, Summe ≈ 12 383)
const FR_BY_LETTER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((c, i) => ({
  name: c,
  count: [612, 1180, 210, 540, 470, 720, 880, 940, 160, 90, 1020, 560, 720, 240, 180, 360, 30, 540, 1480, 480, 160, 260, 760, 40, 220, 280][i],
}));

const FR_TOTAL = 12383;
const FR_VERWEISE = FR_ENTRIES.filter((e) => e.typ === "Verweis").length;

// ── Lemma-Renderer (mit Hochstellung) ───────────────────────────────
function FrLemma({ entry, arrow }) {
  return (
    <span className="lt-serif">
      {arrow && <span style={{ color: "var(--lt-fg-3)", marginRight: 4 }}>→</span>}
      {entry.lemma}
      {entry.sup && <sup style={{ fontSize: "0.7em", fontFamily: "var(--lt-font-serif)" }}>{entry.sup}</sup>}
    </span>
  );
}

// ── Icon-Rail mit Buchstaben-Glyphen ────────────────────────────────
function FrRailGlyph({ letter, label, active, onClick }) {
  return (
    <button onClick={onClick} title={label} style={{
      width: 40, height: 40,
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      background: active ? "var(--lt-primary-soft)" : "transparent",
      color: active ? "var(--lt-primary)" : "var(--lt-fg-3)",
      border: "1px solid " + (active ? "var(--lt-primary-line)" : "transparent"),
      borderRadius: "var(--lt-r-md)",
      fontFamily: "var(--lt-font-serif)",
      fontSize: 19, fontWeight: 600,
      cursor: "pointer"
    }}>
      {letter}
    </button>
  );
}

function FrRail({ register, setRegister }) {
  return (
    <nav style={{
      gridArea: "rail",
      background: "var(--lt-bg-0)",
      borderRight: "1px solid var(--lt-line-1)",
      display: "flex", flexDirection: "column", alignItems: "center",
      padding: "12px 0 10px", gap: 6, boxSizing: "border-box"
    }}>
      <FrRailGlyph letter="F" label="Fischer-Register" active={register === "F"} onClick={() => setRegister("F")} />
      <FrRailGlyph letter="M" label="Meta-Register" active={register === "M"} onClick={() => setRegister("M")} />
      <span style={{ flex: 1 }} />
      <div title="Einstellungen" style={{
        width: 40, height: 40, display: "inline-flex", alignItems: "center", justifyContent: "center",
        color: "var(--lt-fg-3)", cursor: "pointer"
      }}>
        <LTIcon name="settings" size={16} />
      </div>
    </nav>
  );
}

// ── Parameter-Pane: Registerdetails ─────────────────────────────────
// Verweisziel: blau = klickbar, springt zum Ziel-Eintrag (Konvention „Blau nur für Klickbares“).
// Im Prototyp springt es nur, wenn das Ziel in den Beispieldaten vorkommt.
function frIndexOf(lemma) {
  return FR_ENTRIES.findIndex(e => e.lemma === lemma);
}
function FrRefLink({ target, onGoto, style, children }) {
  return (
    <span role="link" tabIndex={0} title={`Zu „${target}“ springen`}
      onClick={e => { e.stopPropagation(); onGoto(target); }}
      onKeyDown={e => { if (e.key === "Enter") { e.stopPropagation(); onGoto(target); } }}
      style={{ color: "var(--lt-info)", cursor: "pointer", borderBottom: "1px dashed var(--lt-info)", ...style }}>
      {children ?? target}
    </span>
  );
}

function FrDetailPane({ entry, layout, onGoto }) {
  const isVerweis = entry.typ === "Verweis";
  return (
    <section style={{
      gridArea: "cfg",
      background: "var(--lt-bg-0)",
      borderRight: layout === "left" ? "1px solid var(--lt-line-1)" : "none",
      borderLeft: layout === "right" ? "1px solid var(--lt-line-1)" : "none",
      display: "flex", flexDirection: "column",
      overflow: "hidden"
    }}>
      {/* Kopf */}
      <div style={{
        padding: "16px 18px 14px",
        background: "var(--lt-bg-2)",
        borderBottom: "1px solid var(--lt-line-1)"
      }}>
        <div className="lt-eyebrow" style={{ marginBottom: 6 }}>Registereintrag</div>
        <h2 className="lt-serif" style={{ margin: 0, fontSize: 26, fontWeight: 600, lineHeight: 1.1 }}>
          <FrLemma entry={entry} />
        </h2>
        <div style={{
          marginTop: 8, display: "flex", alignItems: "center", gap: 8,
          fontSize: 12, color: "var(--lt-fg-3)", fontFamily: "var(--lt-font-mono)"
        }}>
          <span
            onClick={isVerweis ? () => onGoto(entry.verweis) : undefined}
            title={isVerweis ? `Zu „${entry.verweis}“ springen` : undefined}
            style={{
            padding: "1px 7px", borderRadius: 3,
            cursor: isVerweis ? "pointer" : undefined,
            background: isVerweis ? "var(--lt-info-soft)" : "var(--lt-primary-soft)",
            color: isVerweis ? "var(--lt-info)" : "var(--lt-g-700)",
            border: "1px solid " + (isVerweis ? "var(--lt-info-line)" : "var(--lt-primary-line)")
          }}>{entry.typ}</span>
          <span>Seite {entry.seite} · Spalte {entry.spalte}</span>
          {entry.dagger && (
            <span style={{ color: "var(--lt-err)", display: "inline-flex", alignItems: "center", gap: 3 }}>
              <span>†</span> ausgestorben
            </span>
          )}
        </div>
      </div>

      {/* Inhalt */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 18px", display: "flex", flexDirection: "column", gap: 18 }}>
        {isVerweis ? (
          <div>
            <div className="lt-eyebrow" style={{ marginBottom: 8 }}>Verweis</div>
            <div className="lt-serif" style={{ fontSize: 17, color: "var(--lt-fg-1)" }}>
              <span style={{ color: "var(--lt-fg-3)" }}>siehe </span>
              <span>→ <FrRefLink target={entry.verweis} onGoto={onGoto} /></span>
            </div>
          </div>
        ) : (
          <div>
            <div className="lt-eyebrow" style={{ marginBottom: 8 }}>Definition</div>
            <p className="lt-serif" style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: "var(--lt-fg-1)" }}>
              {entry.def || <span style={{ color: "var(--lt-fg-4)", fontStyle: "italic" }}>— keine Definition erfasst —</span>}
            </p>
          </div>
        )}

        <div>
          <div className="lt-eyebrow" style={{ marginBottom: 8 }}>Originalausschnitt</div>
          <div style={{
            fontSize: 11, color: "var(--lt-fg-3)", fontFamily: "var(--lt-font-mono)", marginBottom: 8
          }}>S. {entry.seite}, Spalte {entry.spalte}</div>
          <div style={{
            height: 96, borderRadius: "var(--lt-r-md)",
            border: "1px solid var(--lt-line-2)",
            background: "repeating-linear-gradient(135deg, var(--lt-bg-2) 0 8px, var(--lt-bg-1) 8px 16px)",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <span style={{
              fontFamily: "var(--lt-font-mono)", fontSize: 11, color: "var(--lt-fg-3)",
              background: "var(--lt-bg-0)", padding: "3px 8px", borderRadius: 3,
              border: "1px solid var(--lt-line-1)"
            }}>Faksimile-Ausschnitt</span>
          </div>
        </div>

        <div>
          <div className="lt-eyebrow" style={{ marginBottom: 8 }}>Rohtext</div>
          <p style={{
            margin: 0, padding: "10px 12px",
            background: "var(--lt-bg-1)", border: "1px solid var(--lt-line-1)",
            borderRadius: "var(--lt-r-sm)",
            fontFamily: "var(--lt-font-mono)", fontSize: 11.5, lineHeight: 1.5,
            color: "var(--lt-fg-2)", fontStyle: "italic"
          }}>
            {entry.rohtext || entry.def || "—"}
          </p>
        </div>
      </div>
    </section>
  );
}

// ── Stat-Strip ──────────────────────────────────────────────────────
function FrStatStrip() {
  return (
    <div style={{
      display: "grid", gridTemplateColumns: "0.8fr 1fr 2.3fr",
      borderBottom: "1px solid var(--lt-line-1)",
      background: "var(--lt-bg-0)"
    }}>
      <div style={{ padding: "10px 16px", borderRight: "1px solid var(--lt-line-1)" }}>
        <div className="lt-eyebrow" style={{ fontSize: 10 }}>Bände</div>
        <div style={{ fontSize: 16, fontWeight: 600, marginTop: 1 }}>6</div>
        <div style={{ fontSize: 10.5, color: "var(--lt-fg-3)", fontFamily: "var(--lt-font-mono)" }}>I–VI · 1904–1936</div>
      </div>
      <div style={{ padding: "10px 16px", borderRight: "1px solid var(--lt-line-1)" }}>
        <div className="lt-eyebrow" style={{ fontSize: 10 }}>Einträge</div>
        <div style={{ fontSize: 16, fontWeight: 600, marginTop: 1, fontFamily: "var(--lt-font-mono)" }}>12 383</div>
        <div style={{ fontSize: 10.5, color: "var(--lt-fg-3)", fontFamily: "var(--lt-font-mono)" }}>davon {FR_VERWEISE > 0 ? "2 461" : 0} Verweise</div>
      </div>
      <div style={{ padding: "10px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
        <div style={{ flexShrink: 0 }}>
          <div className="lt-eyebrow" style={{ fontSize: 10 }}>Einträge je Buchstabe</div>
          <div style={{ fontSize: 14, fontWeight: 600, marginTop: 1 }}>Spitze: S</div>
          <div style={{ fontSize: 10.5, color: "var(--lt-fg-3)", fontFamily: "var(--lt-font-mono)" }}>1 480 · Tief: Q 30</div>
        </div>
        <Sparkbars data={FR_BY_LETTER} width={380} height={28} gap={2}
          color="var(--lt-primary)" interactive />
      </div>
    </div>
  );
}

// ── Ergebnis-Panel ──────────────────────────────────────────────────
const FR_COLS = [
  { key: "lemma", label: "Lemma", w: 280 },
  { key: "wortart", label: "Wortart", w: 92 },
  { key: "def", label: "Definition / Verweis", w: "auto" },
  { key: "typ", label: "Typ", w: 108 },
  { key: "seite", label: "Seite", w: 64, align: "right" },
  { key: "dagger", label: "†", w: 40, align: "center" },
];

const frTd = { padding: "7px 12px", verticalAlign: "top" };

function FrResultsPane({ selected, setSelected, onGoto }) {
  const [q, setQ] = React.useState("");
  const query = q.trim().toLowerCase();
  const rows = FR_ENTRIES.map((e, i) => ({ e, i }))
    .filter(({ e }) => !query || e.lemma.toLowerCase().includes(query));

  return (
    <main style={{ gridArea: "main", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Toolbar mit Filter + CSV */}
      <div style={{
        height: 44, padding: "0 16px",
        display: "flex", alignItems: "center", gap: 12,
        borderBottom: "1px solid var(--lt-line-1)", background: "var(--lt-bg-0)"
      }}>
        <h3 style={{ margin: 0, fontSize: 13, fontWeight: 600 }}>Register</h3>
        <div style={{ display: "flex", alignItems: "baseline", gap: 4, fontFamily: "var(--lt-font-mono)", fontSize: 12 }}>
          <span style={{ fontWeight: 600 }}>{query ? rows.length : "12 383"}</span>
          <span style={{ color: "var(--lt-fg-3)" }}>Einträge</span>
        </div>

        <span style={{ flex: 1 }} />

        <div style={{
          display: "flex", alignItems: "center", gap: 6,
          padding: "5px 10px",
          background: "var(--lt-bg-1)", border: "1px solid var(--lt-line-1)",
          borderRadius: "var(--lt-r-sm)", fontSize: 12, color: "var(--lt-fg-3)", width: 300
        }}>
          <LTIcon name="search" size={12} style={{ flexShrink: 0 }} />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Lemma suchen (tippfehlertolerant)…"
            style={{ flex: 1, minWidth: 0, border: "none", outline: "none", background: "transparent", fontSize: 12, color: "var(--lt-fg-1)" }} />
          <span className="lt-kbd" style={{ flexShrink: 0 }}>{frKc("F")}</span>
        </div>

        <button style={{
          display: "inline-flex", alignItems: "center", gap: 7,
          height: 30, padding: "0 12px",
          background: "var(--lt-bg-1)", color: "var(--lt-fg-2)",
          border: "1px solid var(--lt-line-1)", borderRadius: "var(--lt-r-sm)",
          fontSize: 12.5, fontWeight: 500, cursor: "pointer"
        }}>
          <LTIcon name="download" size={13} /> CSV
        </button>
      </div>

      <FrStatStrip />

      <div className="agm-grid" style={{ flex: 1, overflow: "auto", background: "var(--lt-bg-0)" }}>
        <table className="agm-table" style={{
          width: "100%", borderCollapse: "collapse",
          fontFamily: "var(--lt-font-sans)", fontSize: 13,
          tableLayout: "fixed", background: "var(--lt-bg-0)"
        }}>
          <colgroup>
            {FR_COLS.map((c) => <col key={c.key} style={{ width: c.w === "auto" ? "auto" : c.w }} />)}
          </colgroup>
          <thead>
            <tr>
              {FR_COLS.map((c) => (
                <th key={c.key} className="agm-th" style={{
                  height: 40, padding: "0 12px",
                  borderBottom: "1px solid var(--lt-line-2)",
                  background: "var(--lt-bg-0)", position: "sticky", top: 0, zIndex: 1,
                  textAlign: c.align === "right" ? "right" : c.align === "center" ? "center" : "left",
                  fontSize: 12.5, fontWeight: 500, color: "var(--lt-fg-1)"
                }}>
                  {c.label}
                  <span className="agm-resizer" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={FR_COLS.length} style={{ padding: "28px 16px", textAlign: "center", color: "var(--lt-fg-3)", fontSize: 13 }}>
                  Kein Lemma gefunden für „{q}".
                </td>
              </tr>
            ) : rows.map(({ e, i }) => {
              const active = i === selected;
              const isVerweis = e.typ === "Verweis";
              return (
                <tr key={i} className="agm-row"
                  onClick={() => setSelected(i)}
                  style={{
                    borderBottom: "1px solid var(--lt-line-1)",
                    cursor: "pointer",
                    background: active ? "var(--lt-primary-soft)" : undefined,
                    boxShadow: active ? "inset 2px 0 0 var(--lt-primary)" : "none"
                  }}>
                  <td style={frTd}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                      {e.dagger && <span style={{
                        fontSize: 10, color: "var(--lt-err)", fontWeight: 700,
                        width: 14, height: 14, display: "inline-flex", alignItems: "center", justifyContent: "center",
                        background: "var(--lt-err-soft)", border: "1px solid var(--lt-err-line)", borderRadius: 3
                      }}>†</span>}
                      <span style={{ fontSize: 14 }}><FrLemma entry={e} arrow={isVerweis} /></span>
                    </span>
                  </td>
                  <td style={{ ...frTd, fontFamily: "var(--lt-font-mono)", color: "var(--lt-fg-3)", fontSize: 12 }}>{e.wortart || ""}</td>
                  <td style={{ ...frTd, color: "var(--lt-fg-2)", lineHeight: 1.45 }}>
                    {isVerweis ? (
                      <span className="lt-serif" style={{ color: "var(--lt-fg-3)", fontStyle: "italic" }}>→ <FrRefLink target={e.verweis} onGoto={onGoto} /></span>
                    ) : (
                      <span style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={e.def}>
                        {e.def || <span style={{ color: "var(--lt-fg-4)" }}>—</span>}
                      </span>
                    )}
                  </td>
                  <td style={frTd}>
                    {isVerweis
                      ? <FrRefLink target={e.verweis} onGoto={onGoto} style={{ fontSize: 11.5, borderBottom: "none" }}>Verweis</FrRefLink>
                      : <span style={{ fontSize: 11.5, color: "var(--lt-fg-2)" }}>{e.typ}</span>}
                  </td>
                  <td style={{ ...frTd, textAlign: "right", fontFamily: "var(--lt-font-mono)", color: "var(--lt-fg-3)", fontSize: 12 }}>{e.seite}</td>
                  <td style={{ ...frTd, textAlign: "center", color: "var(--lt-err)" }}>{e.dagger ? "†" : ""}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
}

// ── Statuszeile ─────────────────────────────────────────────────────
function FrStatusBar({ register }) {
  return (
    <footer style={{
      gridArea: "stat",
      display: "flex", alignItems: "center",
      background: "var(--lt-bg-0)", borderTop: "1px solid var(--lt-line-1)",
      fontSize: 11, fontFamily: "var(--lt-font-mono)", color: "var(--lt-fg-3)"
    }}>
      <FrSB dot="var(--lt-primary)" k="Register:" v={register === "F" ? "Fischer" : "Meta"} />
      <FrSB k="Quelle:" v="Schwäbisches Wörterbuch" />
      <FrSB k="Bände:" v="6" />
      <span style={{ flex: 1 }} />
      <FrSB v="DE" />
      <div style={{
        display: "flex", alignItems: "center", gap: 6, padding: "0 12px", height: 32,
        borderLeft: "1px solid var(--lt-line-1)"
      }}>
        <span style={{ fontWeight: 600, color: "var(--lt-fg-1)" }}>12 383</span>
        <span>Einträge gesamt</span>
      </div>
      <span title="Version (aus package.json)" style={{
        display: "flex", alignItems: "center", padding: "0 12px", height: 32,
        borderLeft: "1px solid var(--lt-line-1)"
      }}>v{LT_VERSION}</span>
    </footer>
  );
}

function FrSB({ dot, k, v }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 6, padding: "0 10px", height: 32,
      borderRight: "1px solid var(--lt-line-1)"
    }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: 3, background: dot }} />}
      {k && <span style={{ color: "var(--lt-fg-4)" }}>{k}</span>}
      <span>{v}</span>
    </div>
  );
}

// ── Wurzelkomponente ────────────────────────────────────────────────
function FischerRegister() {
  const [register, setRegister] = React.useState("F");
  const [selected, setSelected] = React.useState(8); // ab-äschereⁿ
  const [layout, setLayout] = React.useState("left"); // left | right
  const [dark, setDark] = React.useState(() =>
    typeof document !== "undefined" &&
    document.documentElement.getAttribute("data-theme") === "dark");
  const entry = FR_ENTRIES[selected];
  const goto = (lemma) => { const i = frIndexOf(lemma); if (i >= 0) setSelected(i); };

  const toggleTheme = () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    setDark(next === "dark");
  };

  const gridStyle = layout === "right"
    ? {
        gridTemplateColumns: "56px 1fr 400px",
        gridTemplateAreas: `"head head head" "rail main cfg" "stat stat stat"`
      }
    : {
        gridTemplateColumns: "56px 400px 1fr",
        gridTemplateAreas: `"head head head" "rail cfg main" "stat stat stat"`
      };

  return (
    <div className="lt" style={{
      background: "var(--lt-bg-1)", color: "var(--lt-fg-1)",
      width: "100%", height: "100%",
      display: "grid",
      gridTemplateRows: "44px minmax(0, 1fr) 32px",
      ...gridStyle
    }}>
      {/* Header */}
      <header style={{
        gridArea: "head", display: "flex", alignItems: "center",
        background: "var(--lt-bg-0)", borderBottom: "1px solid var(--lt-line-1)",
        padding: "0 12px", gap: 14
      }}>
        <LTLogo size={18} />
        <span style={{ fontWeight: 600, fontSize: 13 }}>LexoTerm Tools</span>
        <span style={{ color: "var(--lt-fg-4)" }}>/</span>
        <span style={{ color: "var(--lt-fg-3)", fontSize: 13 }}>Register</span>
        <span style={{ color: "var(--lt-fg-4)" }}>/</span>
        <span style={{ color: "var(--lt-fg-2)", fontSize: 13 }}>Fischer</span>
        <span style={{ flex: 1 }} />
        <span className="lt-serif" style={{ fontSize: 13, color: "var(--lt-fg-3)" }}>
          Schwäbisches Wörterbuch
        </span>

        <div style={{
          display: "inline-flex", alignItems: "center", gap: 0,
          border: "1px solid var(--lt-line-1)", borderRadius: "var(--lt-r-sm)",
          padding: 2, background: "var(--lt-bg-1)"
        }}>
          <button onClick={() => setLayout("left")} style={frIconChip(layout === "left")} title="Details links"><LTIcon name="panelL" size={12} /></button>
          <button onClick={() => setLayout("right")} style={frIconChip(layout === "right")} title="Details rechts"><LTIcon name="panelR" size={12} /></button>
        </div>

        <button onClick={toggleTheme} title={dark ? "Heller Modus" : "Dunkler Modus"} style={{
          display: "inline-flex", alignItems: "center", justifyContent: "center",
          width: 28, height: 28,
          background: "var(--lt-bg-1)", border: "1px solid var(--lt-line-1)",
          borderRadius: "var(--lt-r-sm)", color: "var(--lt-fg-2)", cursor: "pointer"
        }}><LTIcon name={dark ? "moon" : "sun"} size={13} /></button>
      </header>

      <FrRail register={register} setRegister={setRegister} />
      <FrDetailPane entry={entry} layout={layout} onGoto={goto} />
      <FrResultsPane selected={selected} setSelected={setSelected} onGoto={goto} />
      <FrStatusBar register={register} />
    </div>
  );
}

Object.assign(window, {
  FischerRegister,
  FR_Lemma: FrLemma,
  FR_ENTRIES,
  FR_BY_LETTER,
  FR_TOTAL,
  FR_VERWEISE,
  FR_frKc: frKc,
  FrRefLink,
  frIndexOf,
});
