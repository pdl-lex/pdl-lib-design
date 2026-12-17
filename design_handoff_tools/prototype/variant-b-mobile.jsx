/* Rechtschreibung — mobile ("Workbench" gestapelt).
   Reihenfolge: Header (Hamburger) → Parameter-Pane → Statistik (eingeklappt)
   → Ergebnisse → Statuszeile. Menü als Modal: Navigation + Layout + Darkmode.
   Reuse: VB_SectionFold, VB_TagComboBox, VB_TagPills, VB_OptionRow,
   VB_ruleOf, VB_matchRow (aus variant-b.jsx). */

function VariantBMobile({ initialMenuOpen = false }) {
  const [menuOpen, setMenuOpen] = React.useState(initialMenuOpen);
  const [openGroup, setOpenGroup] = React.useState("Stil und Schreibung");
  // "params" = Parameter zuerst, "results" = Ergebnisse zuerst
  const [order, setOrder] = React.useState("params");
  const [filter, setFilter] = React.useState(null); // {label,count,color,dim}
  const [dark, setDark] = React.useState(() =>
    typeof document !== "undefined" &&
    document.documentElement.getAttribute("data-theme") === "dark");

  const toggleTheme = (v) => {
    const next = v ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    setDark(v);
  };

  const RAIL_ICON = { "Start": "folder", "XML": "layers", "Stil und Schreibung": "book", "LLM": "flask" };
  const shownTotal = filter ? filter.count : LT_STATS.total;
  const rows = LT_RESULTS.filter((r) => VB_matchRow(r, filter));

  const paramPane = <VBMParams key="p" />;
  const resultsPane = (
    <VBMResults key="r"
      filter={filter} setFilter={setFilter}
      shownTotal={shownTotal} rows={rows} />
  );

  return (
    <MPhone>
      <MStatusBar />
      <MHeader
        crumbs={["Tools", "Rechtschreibung"]}
        onMenu={() => setMenuOpen(true)}
        right={
          <button style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            height: 36, padding: "0 14px", marginRight: 4,
            background: "var(--lt-primary)", color: "var(--lt-on-primary)",
            border: "none", borderRadius: "var(--lt-r-md)",
            fontSize: 13, fontWeight: 600, cursor: "pointer"
          }}>
            <LTIcon name="play" size={12} /> Prüfen
          </button>
        }
      />

      <div style={{ flex: 1, overflowY: "auto", overflowX: "hidden", WebkitOverflowScrolling: "touch" }}>
        {order === "params" ? [paramPane, resultsPane] : [resultsPane, paramPane]}
      </div>

      <MFooter>
        <MDot color="var(--lt-primary)" />
        <span style={{ color: "var(--lt-fg-4)" }}>Daten:</span>
        <span>/mnt/data/wb_xml</span>
        <span style={{ flex: 1 }} />
        <MDot color="var(--lt-warn)" />
        <span>LLM aus</span>
      </MFooter>

      <MMenu open={menuOpen} onClose={() => setMenuOpen(false)} title="LexoTerm Tools">
        <MMenuLabel>Navigation</MMenuLabel>
        {LT_MENU.map((g) => {
          const hasActive = g.items.some((it) => it.active);
          const isOpen = openGroup === g.group;
          return (
            <div key={g.group}>
              <MMenuRow
                icon={RAIL_ICON[g.group]}
                label={g.group}
                active={hasActive && !isOpen ? false : hasActive}
                sub={isOpen ? "▾" : g.items.length}
                onClick={() => setOpenGroup(isOpen ? null : g.group)}
              />
              {isOpen && g.items.map((it) => (
                <MMenuRow key={it.id} indent label={it.label} active={it.active}
                  onClick={() => setMenuOpen(false)} />
              ))}
            </div>
          );
        })}
        <MMenuRow icon="settings" label="Einstellungen" onClick={() => setMenuOpen(false)} />

        <div style={{ height: 1, background: "var(--lt-line-1)", margin: "10px 0" }} />

        <MMenuLabel>Layout</MMenuLabel>
        <MSegmented
          options={["Parameter oben", "Ergebnisse oben"]}
          value={order === "params" ? "Parameter oben" : "Ergebnisse oben"}
          onChange={(v) => setOrder(v === "Parameter oben" ? "params" : "results")}
        />

        <MMenuLabel>Darstellung</MMenuLabel>
        <MMenuToggle icon={dark ? "moon" : "sun"} label="Dunkler Modus" on={dark} onChange={toggleTheme} />
      </MMenu>
    </MPhone>
  );
}

// ── Parameter-Pane (gestapelt) ─────────────────────────────────────
function VBMParams() {
  return (
    <section style={{ background: "var(--lt-bg-0)" }}>
      <MSectionHead
        eyebrow="Stil und Schreibung"
        title={<>
          <h2 style={{ margin: 0, fontSize: 19, fontWeight: 600 }}>Rechtschreibung</h2>
          <span style={{ fontSize: 11.5, color: "var(--lt-fg-3)", fontFamily: "var(--lt-font-mono)" }}>vor 1996/2006</span>
        </>}
        meta="Sucht hochdeutsche Reformschreibungen in Definitionen, Etymologie, Literatur. Für Dialektwörterbücher."
      />

      <div style={{ background: "var(--lt-bg-2)", padding: 12, display: "flex", flexDirection: "column", gap: 10 }}>
        <VB_SectionFold title="Tags" badge={`${LT_TAGS_INCLUDED.length}+${LT_TAGS_EXCLUDED.length}`} open>
          <VB_TagComboBox />
          <VB_TagPills tags={LT_TAGS_INCLUDED.slice(0, 10)} kind="include" />
          <div style={{
            display: "flex", alignItems: "center", gap: 6, padding: "10px 16px 4px",
            fontSize: 11, color: "var(--lt-fg-3)"
          }}>
            <span style={{ width: 6, height: 6, borderRadius: 3, background: "var(--lt-err)" }} />
            Ausgeschlossen
            <span style={{ fontFamily: "var(--lt-font-mono)", color: "var(--lt-fg-4)" }}>{LT_TAGS_EXCLUDED.length}</span>
          </div>
          <VB_TagPills tags={LT_TAGS_EXCLUDED} kind="exclude" />
        </VB_SectionFold>

        <VB_SectionFold title="Wortliste" badge="15 040" open={false}>
          <div style={{ padding: "8px 16px 14px" }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 8, padding: "9px 10px",
              background: "var(--lt-bg-1)", border: "1px solid var(--lt-line-1)", borderRadius: "var(--lt-r-sm)"
            }}>
              <LTIcon name="file" size={14} style={{ color: "var(--lt-primary)" }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12.5, fontWeight: 500 }}>integriert.tsv</div>
                <div style={{ fontSize: 10.5, fontFamily: "var(--lt-font-mono)", color: "var(--lt-fg-3)" }}>15 040 Einträge · 0 eigene</div>
              </div>
            </div>
          </div>
        </VB_SectionFold>

        <VB_SectionFold title="Optionen" badge="3" open={false}>
          <div style={{ padding: "10px 16px 16px", display: "flex", flexDirection: "column", gap: 12, fontSize: 13 }}>
            <VB_OptionRow label="Groß-/Kleinschreibung beachten" on />
            <VB_OptionRow label="Treffer in Attributen einschließen" off />
            <VB_OptionRow label="Erste 100 Treffer / Tag" on />
          </div>
        </VB_SectionFold>
      </div>
    </section>
  );
}

// ── Ergebnisse (Statistik eingeklappt + Kartenliste) ───────────────
function VBMResults({ filter, setFilter, shownTotal, rows }) {
  return (
    <section style={{ background: "var(--lt-bg-0)" }}>
      {/* Ergebnis-Kopfzeile */}
      <div style={{
        display: "flex", alignItems: "center", gap: 10,
        padding: "0 16px", height: 46,
        borderTop: "1px solid var(--lt-line-1)",
        borderBottom: "1px solid var(--lt-line-1)",
        background: "var(--lt-bg-0)"
      }}>
        <h3 style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>Ergebnisse</h3>
        <span style={{ fontFamily: "var(--lt-font-mono)", fontSize: 12.5 }}>
          <b>{shownTotal}</b> <span style={{ color: "var(--lt-fg-3)" }}>Treffer</span>
        </span>
        <span style={{ flex: 1 }} />
        <button style={{
          width: 36, height: 36, display: "inline-flex", alignItems: "center", justifyContent: "center",
          background: "var(--lt-bg-1)", border: "1px solid var(--lt-line-1)",
          borderRadius: "var(--lt-r-sm)", color: "var(--lt-fg-2)", cursor: "pointer"
        }}><LTIcon name="filter" size={14} /></button>
        <button style={{
          width: 36, height: 36, display: "inline-flex", alignItems: "center", justifyContent: "center",
          background: "var(--lt-bg-1)", border: "1px solid var(--lt-line-1)",
          borderRadius: "var(--lt-r-sm)", color: "var(--lt-fg-2)", cursor: "pointer"
        }}><LTIcon name="download" size={14} /></button>
      </div>

      {filter && (
        <div style={{ padding: "8px 16px", borderBottom: "1px solid var(--lt-line-1)" }}>
          <button onClick={() => setFilter(null)} style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            padding: "4px 8px", background: "var(--lt-bg-1)",
            border: "1px solid var(--lt-line-2)", borderRadius: "var(--lt-r-sm)",
            fontSize: 12, color: "var(--lt-fg-1)", cursor: "pointer"
          }}>
            <span style={{ width: 7, height: 7, borderRadius: 4, background: filter.color }} />
            <span style={{ fontFamily: "var(--lt-font-mono)" }}>{filter.label}</span>
            <LTIcon name="x" size={9} style={{ opacity: 0.6 }} />
          </button>
        </div>
      )}

      {/* Statistik — eingeklappt */}
      <MStats summary={`${LT_STATS.total} Treffer · 4.17 s`}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
          <MStatCard label="Treffer" value={LT_STATS.total} sub="aus 3 842 Dateien" mono />
          <MStatCard label="Top-Regel" value="ß → ss" sub="187 · 47%" />
          <MStatCard label="Tags" value="7" sub="bedeutung · 124" mono />
          <MStatCard label="Dauer" value="4.17 s" sub="147 MB gescannt" mono />
        </div>
        <VBMBarBlock title="Nach Regel" data={LT_STATS.byRule} color="var(--lt-primary)"
          dim="rule" filter={filter} setFilter={setFilter} />
        <VBMBarBlock title="Nach Tag" data={LT_STATS.byTag} color="var(--lt-info)"
          dim="tag" filter={filter} setFilter={setFilter} />
        <VBMBarBlock title="Nach Band" data={LT_STATS.byVolume} color="var(--lt-warn)"
          dim="volume" filter={filter} setFilter={setFilter} />
      </MStats>

      {/* Ergebnisliste als Karten */}
      <div>
        {rows.length === 0 ? (
          <div style={{ padding: "30px 16px", textAlign: "center", color: "var(--lt-fg-3)", fontSize: 13 }}>
            Keine Treffer für diesen Filter in den Beispieldaten.
          </div>
        ) : rows.map((r, i) => (
          <div key={i} style={{
            padding: "12px 16px", borderBottom: "1px solid var(--lt-line-1)",
            display: "flex", flexDirection: "column", gap: 7
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <LTIcon name="file" size={13} style={{ color: "var(--lt-fg-4)" }} />
              <span style={{ fontFamily: "var(--lt-font-mono)", fontSize: 12.5, fontWeight: 500 }}>{r.file}</span>
              <span style={{ color: "var(--lt-fg-4)", fontSize: 11, fontFamily: "var(--lt-font-mono)" }}>· Z. {r.line}</span>
              <span style={{ flex: 1 }} />
              <span style={{
                fontSize: 10.5, fontFamily: "var(--lt-font-mono)",
                padding: "1px 6px", background: "var(--lt-bg-2)", color: "var(--lt-fg-2)", borderRadius: 3
              }}>{r.tag}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: "var(--lt-font-mono)", fontSize: 13.5 }}>
              <span style={{ color: "var(--lt-err)" }}>{r.found}</span>
              <LTIcon name="chevron" size={11} style={{ color: "var(--lt-fg-4)" }} />
              <LTDiff a={r.found} b={r.sugg} />
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8, fontSize: 12 }}>
              <span style={{ color: "var(--lt-fg-2)", fontStyle: "italic", flex: 1, minWidth: 0,
                overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.context}</span>
              <span style={{ color: "var(--lt-fg-4)", fontFamily: "var(--lt-font-mono)", fontSize: 10.5, flexShrink: 0 }}>{r.print}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function VBMBarBlock({ title, data, color, dim, filter, setFilter }) {
  const activeIndex = filter && filter.dim === dim ? filter.index : null;
  const onSelect = (i) => {
    const d = data[i];
    setFilter((prev) => prev && prev.dim === dim && prev.index === i
      ? null
      : { dim, index: i, label: d.name, count: d.count, color });
  };
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
        <span className="lt-eyebrow" style={{ fontSize: 9.5 }}>{title}</span>
        <span style={{ fontSize: 10.5, fontFamily: "var(--lt-font-mono)", color: "var(--lt-fg-4)" }}>tippen zum Filtern</span>
      </div>
      <Sparkbars data={data} width={330} height={30} gap={3} color={color}
        interactive activeIndex={activeIndex} onSelect={onSelect} />
    </div>
  );
}

window.VariantBMobile = VariantBMobile;
