/* Fischer-Register — mobile (gestapelt).
   Reihenfolge: Header (Hamburger) → Detail-Pane (Parameter) → Statistik
   (eingeklappt) → Registerliste → Statuszeile. Menü als Modal:
   Register-Wechsel F/M + Layout + Darkmode.
   Reuse: FR_Lemma, FR_ENTRIES, FR_BY_LETTER (aus fischer-register.jsx). */

function FischerRegisterMobile({ initialMenuOpen = false }) {
  const [menuOpen, setMenuOpen] = React.useState(initialMenuOpen);
  const [register, setRegister] = React.useState("F");
  const [selected, setSelected] = React.useState(8); // ab-äschereⁿ
  const [order, setOrder] = React.useState("detail"); // detail | list
  const [q, setQ] = React.useState("");
  const [dark, setDark] = React.useState(() =>
    typeof document !== "undefined" &&
    document.documentElement.getAttribute("data-theme") === "dark");

  const toggleTheme = (v) => {
    const next = v ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    setDark(v);
  };

  const entry = FR_ENTRIES[selected];
  const query = q.trim().toLowerCase();
  const rows = FR_ENTRIES.map((e, i) => ({ e, i }))
    .filter(({ e }) => !query || e.lemma.toLowerCase().includes(query));

  const goto = (lemma) => { const i = frIndexOf(lemma); if (i >= 0) setSelected(i); };
  const detailPane = <FRMDetail key="d" entry={entry} onGoto={goto} />;
  const listPane = (
    <FRMList key="l" rows={rows} q={q} setQ={setQ}
      selected={selected} setSelected={setSelected} onGoto={goto} />
  );

  return (
    <MPhone>
      <MStatusBar />
      <MHeader crumbs={["Register", "Fischer"]} onMenu={() => setMenuOpen(true)} />

      <div style={{ flex: 1, overflowY: "auto", overflowX: "hidden", WebkitOverflowScrolling: "touch" }}>
        {order === "detail" ? [detailPane, listPane] : [listPane, detailPane]}
      </div>

      <MFooter>
        <MDot color="var(--lt-primary)" />
        <span style={{ color: "var(--lt-fg-4)" }}>Register:</span>
        <span>{register === "F" ? "Fischer" : "Meta"}</span>
        <span style={{ flex: 1 }} />
        <span style={{ fontWeight: 600, color: "var(--lt-fg-1)" }}>12 383</span>
        <span>Einträge</span>
      </MFooter>

      <MMenu open={menuOpen} onClose={() => setMenuOpen(false)} title="LexoTerm Register">
        <MMenuLabel>Register</MMenuLabel>
        <MMenuRow letter="F" label="Fischer-Register" active={register === "F"}
          sub="Schwäbisch" onClick={() => { setRegister("F"); setMenuOpen(false); }} />
        <MMenuRow letter="M" label="Meta-Register" active={register === "M"}
          onClick={() => { setRegister("M"); setMenuOpen(false); }} />
        <MMenuRow icon="settings" label="Einstellungen" onClick={() => setMenuOpen(false)} />

        <div style={{ height: 1, background: "var(--lt-line-1)", margin: "10px 0" }} />

        <MMenuLabel>Layout</MMenuLabel>
        <MSegmented
          options={["Detail oben", "Liste oben"]}
          value={order === "detail" ? "Detail oben" : "Liste oben"}
          onChange={(v) => setOrder(v === "Detail oben" ? "detail" : "list")}
        />

        <MMenuLabel>Darstellung</MMenuLabel>
        <MMenuToggle icon={dark ? "moon" : "sun"} label="Dunkler Modus" on={dark} onChange={toggleTheme} />
      </MMenu>
    </MPhone>
  );
}

// ── Detail-Pane (Parameter-Äquivalent) ─────────────────────────────
function FRMDetail({ entry, onGoto }) {
  const isVerweis = entry.typ === "Verweis";
  return (
    <section style={{ background: "var(--lt-bg-0)" }}>
      <div style={{
        padding: "14px 16px 13px", background: "var(--lt-bg-2)",
        borderBottom: "1px solid var(--lt-line-1)"
      }}>
        <div className="lt-eyebrow" style={{ marginBottom: 5, fontSize: 10 }}>Registereintrag</div>
        <h2 className="lt-serif" style={{ margin: 0, fontSize: 28, fontWeight: 600, lineHeight: 1.05 }}>
          <FR_Lemma entry={entry} />
        </h2>
        <div style={{
          marginTop: 9, display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap",
          fontSize: 12, color: "var(--lt-fg-3)", fontFamily: "var(--lt-font-mono)"
        }}>
          <span
            onClick={isVerweis ? () => onGoto(entry.verweis) : undefined}
            title={isVerweis ? `Zu „${entry.verweis}“ springen` : undefined}
            style={{
            padding: "2px 8px", borderRadius: 3,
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

      <div style={{ padding: "14px 16px", display: "flex", flexDirection: "column", gap: 16 }}>
        {isVerweis ? (
          <div>
            <div className="lt-eyebrow" style={{ marginBottom: 7 }}>Verweis</div>
            <div className="lt-serif" style={{ fontSize: 17 }}>
              <span style={{ color: "var(--lt-fg-3)" }}>siehe </span>
              <span>→ <FrRefLink target={entry.verweis} onGoto={onGoto} /></span>
            </div>
          </div>
        ) : (
          <div>
            <div className="lt-eyebrow" style={{ marginBottom: 7 }}>Definition</div>
            <p className="lt-serif" style={{ margin: 0, fontSize: 15, lineHeight: 1.55 }}>
              {entry.def || <span style={{ color: "var(--lt-fg-4)", fontStyle: "italic" }}>— keine Definition erfasst —</span>}
            </p>
          </div>
        )}

        <div>
          <div className="lt-eyebrow" style={{ marginBottom: 7 }}>Faksimile</div>
          <div style={{
            height: 88, borderRadius: "var(--lt-r-md)", border: "1px solid var(--lt-line-2)",
            background: "repeating-linear-gradient(135deg, var(--lt-bg-2) 0 8px, var(--lt-bg-1) 8px 16px)",
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <span style={{
              fontFamily: "var(--lt-font-mono)", fontSize: 11, color: "var(--lt-fg-3)",
              background: "var(--lt-bg-0)", padding: "3px 8px", borderRadius: 3, border: "1px solid var(--lt-line-1)"
            }}>Faksimile-Ausschnitt · S. {entry.seite}</span>
          </div>
        </div>

        <div>
          <div className="lt-eyebrow" style={{ marginBottom: 7 }}>Rohtext</div>
          <p style={{
            margin: 0, padding: "10px 12px",
            background: "var(--lt-bg-1)", border: "1px solid var(--lt-line-1)", borderRadius: "var(--lt-r-sm)",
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

// ── Registerliste + Statistik ──────────────────────────────────────
function FRMList({ rows, q, setQ, selected, setSelected, onGoto }) {
  return (
    <section style={{ background: "var(--lt-bg-0)" }}>
      <div style={{
        padding: "0 16px", height: 46, display: "flex", alignItems: "center", gap: 10,
        borderTop: "1px solid var(--lt-line-1)", borderBottom: "1px solid var(--lt-line-1)"
      }}>
        <h3 style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>Register</h3>
        <span style={{ fontFamily: "var(--lt-font-mono)", fontSize: 12.5 }}>
          <b>{q.trim() ? rows.length : "12 383"}</b> <span style={{ color: "var(--lt-fg-3)" }}>Einträge</span>
        </span>
        <span style={{ flex: 1 }} />
        <button style={{
          width: 36, height: 36, display: "inline-flex", alignItems: "center", justifyContent: "center",
          background: "var(--lt-bg-1)", border: "1px solid var(--lt-line-1)",
          borderRadius: "var(--lt-r-sm)", color: "var(--lt-fg-2)", cursor: "pointer"
        }}><LTIcon name="download" size={14} /></button>
      </div>

      {/* Suche */}
      <div style={{ padding: "10px 16px", borderBottom: "1px solid var(--lt-line-1)" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 8, height: 40, padding: "0 12px",
          background: "var(--lt-bg-1)", border: "1px solid var(--lt-line-1)", borderRadius: "var(--lt-r-md)"
        }}>
          <LTIcon name="search" size={14} style={{ color: "var(--lt-fg-3)" }} />
          <input value={q} onChange={(e) => setQ(e.target.value)}
            placeholder="Lemma suchen (tippfehlertolerant)…"
            style={{ flex: 1, minWidth: 0, border: "none", outline: "none", background: "transparent",
              fontSize: 14, color: "var(--lt-fg-1)" }} />
        </div>
      </div>

      {/* Statistik — eingeklappt */}
      <MStats summary="12 383 Einträge · 6 Bände">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
          <MStatCard label="Bände" value="6" sub="I–VI · 1904–1936" />
          <MStatCard label="Einträge" value="12 383" sub="2 461 Verweise" mono />
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
          <span className="lt-eyebrow" style={{ fontSize: 9.5 }}>Einträge je Buchstabe</span>
          <span style={{ fontSize: 10.5, fontFamily: "var(--lt-font-mono)", color: "var(--lt-fg-4)" }}>Spitze S · 1 480</span>
        </div>
        <Sparkbars data={FR_BY_LETTER} width={330} height={32} gap={2} color="var(--lt-primary)" interactive />
      </MStats>

      {/* Liste */}
      <div>
        {rows.length === 0 ? (
          <div style={{ padding: "30px 16px", textAlign: "center", color: "var(--lt-fg-3)", fontSize: 13 }}>
            Kein Lemma gefunden für „{q}".
          </div>
        ) : rows.map(({ e, i }) => {
          const active = i === selected;
          const isVerweis = e.typ === "Verweis";
          return (
            <button key={i} onClick={() => setSelected(i)} style={{
              width: "100%", textAlign: "left", cursor: "pointer",
              display: "flex", flexDirection: "column", gap: 5,
              padding: "12px 16px", border: "none",
              borderBottom: "1px solid var(--lt-line-1)",
              borderLeft: active ? "3px solid var(--lt-primary)" : "3px solid transparent",
              background: active ? "var(--lt-primary-soft)" : "var(--lt-bg-0)"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {e.dagger && <span style={{
                  fontSize: 10, color: "var(--lt-err)", fontWeight: 700,
                  width: 15, height: 15, display: "inline-flex", alignItems: "center", justifyContent: "center",
                  background: "var(--lt-err-soft)", border: "1px solid var(--lt-err-line)", borderRadius: 3
                }}>†</span>}
                <span style={{ fontSize: 16 }}><FR_Lemma entry={e} arrow={isVerweis} /></span>
                {e.wortart && <span style={{ fontSize: 11.5, fontFamily: "var(--lt-font-mono)", color: "var(--lt-fg-4)" }}>{e.wortart}</span>}
                <span style={{ flex: 1 }} />
                <span style={{ fontSize: 11, fontFamily: "var(--lt-font-mono)", color: "var(--lt-fg-4)" }}>S. {e.seite}</span>
              </div>
              <div style={{ fontSize: 12.5, color: "var(--lt-fg-2)", lineHeight: 1.4,
                overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {isVerweis
                  ? <span className="lt-serif" style={{ color: "var(--lt-fg-3)", fontStyle: "italic" }}>→ <FrRefLink target={e.verweis} onGoto={onGoto} /></span>
                  : (e.def || <span style={{ color: "var(--lt-fg-4)" }}>—</span>)}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

window.FischerRegisterMobile = FischerRegisterMobile;
