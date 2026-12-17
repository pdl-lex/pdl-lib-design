/* Variant B — "Workbench"
   Split-view IDE pattern:
   - Slim icon rail (52px) on the far left with module nav
   - Configurator pane (380px) with collapsible sections
   - Results pane dominates; results header doubles as toolbar
   - Inline tag picker as a dropdown combobox with search
   - Mini-stat strip lives inside the results pane
   - Status bar bottom
*/

// Platform-aware modifier label: ⌘ on Mac, "Strg" on Windows/Linux (UI is German).
const IS_MAC = typeof navigator !== "undefined" &&
  /mac/i.test(navigator.platform || navigator.userAgent || "");
function kc(key) { return IS_MAC ? `⌘${key}` : `Strg+${key}`; }

function VariantB() {
  const [railPinned, setRailPinned] = React.useState(false);
  const [layout, setLayout] = React.useState("left"); // left | right | bottom
  const [dark, setDark] = React.useState(() =>
    typeof document !== "undefined" &&
    document.documentElement.getAttribute("data-theme") === "dark");

  const toggleTheme = () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    setDark(next === "dark");
  };

  // ── Command palette (demo) ──────────────────────────────────
  const [cmdOpen, setCmdOpen] = React.useState(false);
  const [toast, setToast] = React.useState(null);
  const toastTimer = React.useRef(null);
  const fireToast = (msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 1900);
  };

  React.useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const cmdActions = [
    { group: "Module", icon: "layers", label: "XML/TL0 Validator öffnen", run: () => fireToast("Modul geöffnet · XML/TL0 Validator") },
    { group: "Module", icon: "layers", label: "Strukturanalyse öffnen", run: () => fireToast("Modul geöffnet · Strukturanalyse") },
    { group: "Module", icon: "flask", label: "Texterkennung (OCR) öffnen", run: () => fireToast("Modul geöffnet · Texterkennung (OCR)") },
    { group: "Tags", icon: "plus", label: "Tag einschließen · lemma-variante", run: () => fireToast("Eingeschlossen · lemma-variante") },
    { group: "Tags", icon: "x", label: "Tag ausschließen · autor", run: () => fireToast("Ausgeschlossen · autor") },
    { group: "Aktionen", icon: "play", label: "Prüfung starten", hint: kc("↵"), run: () => fireToast("Prüfung gestartet …") },
    { group: "Aktionen", icon: "download", label: "Treffer als CSV exportieren", run: () => fireToast("CSV-Export gestartet …") },
    { group: "Aktionen", icon: dark ? "sun" : "moon", label: dark ? "Heller Modus" : "Dunkler Modus", run: () => toggleTheme() },
    { group: "Aktionen", icon: "panelL", label: "Layout · Konfiguration links", run: () => setLayout("left") },
    { group: "Aktionen", icon: "panelR", label: "Layout · Konfiguration rechts", run: () => setLayout("right") },
    { group: "Aktionen", icon: "panelT", label: "Layout · Konfiguration oben", run: () => setLayout("bottom") },
    { group: "Einstellungen", icon: "flask", label: "LLM konfigurieren", run: () => fireToast("LLM-Einstellungen geöffnet") },
    { group: "Einstellungen", icon: "folder", label: "Datenpfad ändern", run: () => fireToast("Datenpfad-Dialog geöffnet") },
  ];

  const railW = railPinned ? 248 : 56;
  // Bottom layout = stacked / mobile-style: config on top, sections vertical.
  const horizontal = false;

  const gridStyle =
    layout === "right"
      ? {
          gridTemplateColumns: `${railW}px 1fr 380px`,
          gridTemplateRows: "44px 1fr 32px",
          gridTemplateAreas: `"head head head" "rail main cfg" "stat stat stat"`
        }
      : layout === "bottom"
      ? {
          gridTemplateColumns: `${railW}px 1fr`,
          gridTemplateRows: "44px minmax(320px, 48%) 1fr 32px",
          gridTemplateAreas: `"head head" "rail cfg" "rail main" "stat stat"`
        }
      : {
          gridTemplateColumns: `${railW}px 380px 1fr`,
          gridTemplateRows: "44px 1fr 32px",
          gridTemplateAreas: `"head head head" "rail cfg main" "stat stat stat"`
        };

  return (
    <div className="lt vb-root" style={{
      background: "var(--lt-bg-1)",
      color: "var(--lt-fg-1)",
      width: "100%", minHeight: "100%",
      display: "grid",
      transition: "grid-template-columns .18s ease",
      ...gridStyle
    }}>
      {/* ─── Header ───────────────────────────────────────────── */}
      <header style={{
        gridArea: "head",
        display: "flex", alignItems: "center",
        background: "var(--lt-bg-0)",
        borderBottom: "1px solid var(--lt-line-1)",
        padding: "0 12px",
        gap: 14
      }}>
        <LTLogo size={18} />
        <span style={{ fontWeight: 600, fontSize: 13 }}>LexoTerm Tools</span>
        <span style={{ color: "var(--lt-fg-4)" }}>/</span>
        <span style={{ color: "var(--lt-fg-3)", fontSize: 13 }}>Wörterbuchkonsistenzprüfung</span>
        <span style={{ color: "var(--lt-fg-4)" }}>/</span>
        <span style={{ color: "var(--lt-fg-2)", fontSize: 13 }}>Rechtschreibung</span>

        <span style={{ flex: 1 }} />

        {/* Pill: command palette */}
        <button onClick={() => setCmdOpen(true)} style={{
          display: "flex", alignItems: "center", gap: 8,
          padding: "5px 10px",
          background: "var(--lt-bg-1)",
          border: "1px solid var(--lt-line-1)",
          borderRadius: "var(--lt-r-md)",
          color: "var(--lt-fg-3)",
          fontSize: 12,
          width: 240,
          cursor: "pointer"
        }}>
          <LTIcon name="search" size={12} />
          <span>Befehl, Modul, Tag…</span>
          <span style={{ flex: 1 }} />
          <span className="lt-kbd">{kc("K")}</span>
        </button>

        <div style={{
          display: "inline-flex", alignItems: "center", gap: 0,
          border: "1px solid var(--lt-line-1)",
          borderRadius: "var(--lt-r-sm)",
          padding: 2,
          background: "var(--lt-bg-1)"
        }}>
          <button onClick={() => setLayout("left")} style={iconChip(layout === "left")} title="Konfiguration links"><LTIcon name="panelL" size={12} /></button>
          <button onClick={() => setLayout("right")} style={iconChip(layout === "right")} title="Konfiguration rechts"><LTIcon name="panelR" size={12} /></button>
          <button onClick={() => setLayout("bottom")} style={iconChip(layout === "bottom")} title="Konfiguration oben (gestapelt)"><LTIcon name="panelT" size={12} /></button>
        </div>

        <button onClick={toggleTheme} style={{ ...iconBtnSquare }} title={dark ? "Heller Modus" : "Dunkler Modus"}><LTIcon name={dark ? "moon" : "sun"} size={13} /></button>
      </header>

      {/* ─── Icon rail ────────────────────────────────────────── */}
      <IconRail pinned={railPinned} onPinChange={setRailPinned} />

      {/* ─── Configurator pane ────────────────────────────────── */}
      <section style={{
        gridArea: "cfg",
        background: "var(--lt-bg-0)",
        borderRight: layout === "left" ? "1px solid var(--lt-line-1)" : "none",
        borderLeft: layout === "right" ? "1px solid var(--lt-line-1)" : "none",
        borderBottom: layout === "bottom" ? "1px solid var(--lt-line-1)" : "none",
        display: "flex", flexDirection: horizontal ? "row" : "column",
        overflow: "hidden"
      }}>
        {/* Module header */}
        <div style={{
          padding: "14px 18px 12px",
          background: "var(--lt-bg-2)",
          borderBottom: horizontal ? "none" : "1px solid var(--lt-line-1)",
          borderRight: horizontal ? "1px solid var(--lt-line-1)" : "none",
          width: horizontal ? 320 : "auto", flexShrink: 0
        }}>
          <div className="lt-eyebrow" style={{ marginBottom: 4 }}>
            Stil und Schreibung
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>Rechtschreibung</h2>
            <span style={{
              fontSize: 11, color: "var(--lt-fg-3)", fontFamily: "var(--lt-font-mono)"
            }}>vor 1996/2006</span>
          </div>
          <p style={{
            margin: "6px 0 0", color: "var(--lt-fg-3)", fontSize: 12, lineHeight: 1.45
          }}>
            Sucht hochdeutsche Reformschreibungen in Definitionen, Etymologie,
            Literatur. Geeignet für Dialektwörterbücher.
          </p>
        </div>

        <div className={horizontal ? "cfg-scroll cfg-h" : "cfg-scroll"} style={{
          overflowY: horizontal ? "hidden" : "auto",
          overflowX: horizontal ? "auto" : "hidden",
          flex: 1,
          background: "var(--lt-bg-2)",
          padding: 12,
          display: "flex", flexDirection: horizontal ? "row" : "column", gap: 10
        }}>
          <SectionFold title="Tags" badge={`${LT_TAGS_INCLUDED.length}+${LT_TAGS_EXCLUDED.length}`} open>
            <TagComboBox />
            <TagPills tags={LT_TAGS_INCLUDED.slice(0, 12)} kind="include" />
            <div style={{
              display: "flex", alignItems: "center", gap: 6, padding: "10px 16px 4px",
              fontSize: 11, color: "var(--lt-fg-3)"
            }}>
              <span style={{ width: 6, height: 6, borderRadius: 3, background: "var(--lt-err)" }} />
              Ausgeschlossen
              <span style={{ fontFamily: "var(--lt-font-mono)", color: "var(--lt-fg-4)" }}>
                {LT_TAGS_EXCLUDED.length}
              </span>
            </div>
            <TagPills tags={LT_TAGS_EXCLUDED} kind="exclude" />
          </SectionFold>

          <SectionFold title="Wortliste" badge="15 040" open>
            <div style={{ padding: "8px 16px 14px", display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{
                display: "flex", alignItems: "center", gap: 8,
                padding: "8px 10px",
                background: "var(--lt-bg-1)",
                border: "1px solid var(--lt-line-1)",
                borderRadius: "var(--lt-r-sm)"
              }}>
                <LTIcon name="file" size={13} style={{ color: "var(--lt-primary)" }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 500 }}>integriert.tsv</div>
                  <div style={{
                    fontSize: 10, fontFamily: "var(--lt-font-mono)", color: "var(--lt-fg-3)"
                  }}>15 040 Einträge · 0 eigene</div>
                </div>
                <button style={iconBtnTiny}><LTIcon name="download" size={11} /></button>
                <button style={iconBtnTiny}><LTIcon name="upload" size={11} /></button>
              </div>
              <div style={{
                display: "flex", alignItems: "center", gap: 8, fontSize: 12
              }}>
                <span style={{ color: "var(--lt-fg-3)" }}>Modus</span>
                <Segmented options={["Ergänzen", "Ersetzen"]} value="Ergänzen" />
              </div>
            </div>
          </SectionFold>

          <SectionFold title="Optionen" badge="3" open={false}>
            <div style={{
              padding: "8px 16px 16px",
              display: "flex", flexDirection: "column", gap: 10,
              fontSize: 12, color: "var(--lt-fg-2)"
            }}>
              <OptionRow label="Groß-/Kleinschreibung beachten" on />
              <OptionRow label="Treffer in Attributen einschließen" off />
              <OptionRow label="Erste 100 Treffer / Tag" on />
            </div>
          </SectionFold>
        </div>

        {/* Run row */}
        <div style={horizontal ? {
          width: 184, flexShrink: 0, boxSizing: "border-box",
          padding: 14,
          borderLeft: "1px solid var(--lt-line-1)",
          background: "var(--lt-bg-2)",
          display: "flex", flexDirection: "column", gap: 10
        } : {
          height: 48, boxSizing: "border-box",
          padding: "0 14px",
          borderTop: "1px solid var(--lt-line-1)",
          background: "var(--lt-bg-2)",
          display: "flex", gap: 10, alignItems: "center"
        }}>
          <button style={horizontal ? { ...btnPrimaryB, width: "100%" } : { ...btnPrimaryB, flex: 1 }}>
            <LTIcon name="play" size={12} />
            Prüfen
            <span style={{ opacity: 0.65, fontSize: 11, marginLeft: 4 }} className="lt-mono">{kc("↵")}</span>
          </button>
          <button style={horizontal ? { ...iconBtnSquare, width: "100%", height: 36 } : { ...iconBtnSquare, width: 36, height: 36 }}><LTIcon name="refresh" size={13} /></button>
        </div>
      </section>

      {/* ─── Main: results pane ───────────────────────────────── */}
      <main style={{
        gridArea: "main",
        display: "flex", flexDirection: "column",
        overflow: "hidden"
      }}>
        <ResultsPaneB />
      </main>

      <StatusBarB />

      {cmdOpen && <CommandPaletteB actions={cmdActions} onClose={() => setCmdOpen(false)} />}
      {toast && <DemoToast msg={toast} />}
    </div>);

}

// ── Sub-components for Variant B ──────────────────────────────────

const iconBtnSquare = {
  display: "inline-flex", alignItems: "center", justifyContent: "center",
  width: 28, height: 28,
  background: "var(--lt-bg-1)",
  border: "1px solid var(--lt-line-1)",
  borderRadius: "var(--lt-r-sm)",
  color: "var(--lt-fg-2)",
  cursor: "pointer"
};
const iconBtnTiny = {
  display: "inline-flex", alignItems: "center", justifyContent: "center",
  width: 22, height: 22,
  background: "transparent",
  border: "1px solid var(--lt-line-1)",
  borderRadius: "var(--lt-r-xs)",
  color: "var(--lt-fg-2)",
  cursor: "pointer"
};
function iconChip(active) {
  return {
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    width: 22, height: 20,
    background: active ? "var(--lt-bg-0)" : "transparent",
    color: active ? "var(--lt-fg-1)" : "var(--lt-fg-3)",
    border: "none",
    borderRadius: 3,
    cursor: "pointer",
    boxShadow: active ? "var(--lt-shadow-1)" : "none"
  };
}
const btnPrimaryB = {
  display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
  background: "var(--lt-primary)",
  color: "var(--lt-on-primary)",
  border: "1px solid var(--lt-primary)",
  height: 36, boxSizing: "border-box",
  padding: "0 16px",
  borderRadius: "var(--lt-r-md)",
  fontSize: 13,
  fontWeight: 600,
  cursor: "pointer"
};

const RAIL_ICON = {
  "Start": "folder",
  "XML": "layers",
  "Stil und Schreibung": "book",
  "LLM": "flask"
};

function railActiveGroup() {
  const g = LT_MENU.find((g) => g.items.some((it) => it.active));
  return g ? g.group : LT_MENU[0].group;
}

function IconRail({ pinned, onPinChange }) {
  const [hover, setHover] = React.useState(false);
  const [openGroup, setOpenGroup] = React.useState(railActiveGroup());
  const activeGroup = railActiveGroup();
  const expanded = pinned || hover;

  return (
    <nav
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        gridArea: "rail",
        position: "relative",
        background: "var(--lt-bg-0)",
        borderRight: "1px solid var(--lt-line-1)",
        zIndex: 30
      }}>
      
      {/* Collapsed icon strip — hidden when pinned (panel fills the cell) */}
      {!pinned &&
      <div
        onClick={() => onPinChange(true)}
        title="Navigation öffnen"
        style={{
        width: 56, height: "100%",
        display: "flex", flexDirection: "column", alignItems: "center",
        padding: "12px 0 10px", gap: 4,
        boxSizing: "border-box",
        cursor: "pointer"
      }}>
          {LT_MENU.map((g) =>
        <RailGlyph key={g.group}
        icon={RAIL_ICON[g.group]}
        label={g.group}
        active={g.group === activeGroup}
        count={g.items.length} />
        )}
          <span style={{ flex: 1 }} />
          <RailGlyph icon="settings" label="Einstellungen" />
        </div>
      }

      {/* Expanded panel — inline when pinned, flyout overlay on hover */}
      <div style={{
        position: pinned ? "relative" : "absolute",
        top: 0, left: 0, bottom: 0,
        width: pinned ? "100%" : 248,
        height: "100%",
        background: "var(--lt-bg-0)",
        borderRight: pinned ? "none" : "1px solid var(--lt-line-1)",
        boxShadow: !pinned && hover ? "var(--lt-shadow-pop)" : "none",
        display: "flex", flexDirection: "column",
        overflow: "hidden",
        boxSizing: "border-box",
        opacity: expanded ? 1 : 0,
        transform: expanded ? "translateX(0)" : "translateX(-6px)",
        pointerEvents: expanded ? "auto" : "none",
        transition: "opacity .14s ease, transform .14s ease"
      }}>
        <div style={{
          height: 44, flexShrink: 0,
          display: "flex", alignItems: "center", gap: 8,
          padding: "0 8px 0 14px",
          borderBottom: "1px solid var(--lt-line-1)"
        }}>
          <span className="lt-eyebrow" style={{ flex: 1 }}>Navigation</span>
          <button
            title={pinned ? "Einklappen" : "Angeheftet halten"}
            onClick={() => onPinChange(!pinned)}
            style={{
              width: 26, height: 26,
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              background: pinned ? "var(--lt-primary-soft)" : "transparent",
              color: pinned ? "var(--lt-primary)" : "var(--lt-fg-3)",
              border: "1px solid " + (pinned ? "var(--lt-primary-line)" : "var(--lt-line-1)"),
              borderRadius: "var(--lt-r-sm)",
              cursor: "pointer"
            }}>
            <LTIcon name="pin" size={13} />
          </button>
        </div>

        <div style={{ overflowY: "auto", flex: 1, padding: "8px 8px" }}>
          {LT_MENU.map((g) =>
          <RailGroup key={g.group}
          group={g}
          icon={RAIL_ICON[g.group]}
          open={openGroup === g.group}
          onToggle={() => setOpenGroup(openGroup === g.group ? null : g.group)} />
          )}
        </div>

        <div style={{ borderTop: "1px solid var(--lt-line-1)", padding: "8px" }}>
          <button style={railRow(false)}>
            <LTIcon name="settings" size={15} style={{ color: "var(--lt-fg-3)" }} />
            <span style={{ flex: 1, fontSize: 13 }}>Einstellungen</span>
          </button>
        </div>
      </div>
    </nav>);

}

function RailGlyph({ icon, label, active, count }) {
  return (
    <div title={label} style={{
      width: 40, height: 40,
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      position: "relative",
      background: active ? "var(--lt-primary-soft)" : "transparent",
      color: active ? "var(--lt-primary)" : "var(--lt-fg-3)",
      border: "1px solid " + (active ? "var(--lt-primary-line)" : "transparent"),
      borderRadius: "var(--lt-r-md)"
    }}>
      <LTIcon name={icon} size={16} />
      {count > 1 && <span style={{
        position: "absolute", top: 2, right: 2,
        fontSize: 9, fontFamily: "var(--lt-font-mono)",
        color: active ? "var(--lt-primary)" : "var(--lt-fg-4)"
      }}>{count}</span>}
    </div>);

}

function railRow(active) {
  return {
    width: "100%",
    display: "flex", alignItems: "center", gap: 10,
    padding: "7px 8px",
    background: "transparent",
    border: "none",
    borderRadius: "var(--lt-r-sm)",
    color: active ? "var(--lt-fg-1)" : "var(--lt-fg-2)",
    cursor: "pointer",
    textAlign: "left"
  };
}

function RailGroup({ group, icon, open, onToggle }) {
  const hasActive = group.items.some((it) => it.active);
  return (
    <div style={{ marginBottom: 2 }}>
      <button onClick={onToggle} style={{
        ...railRow(hasActive),
        fontWeight: 600,
        fontSize: 13
      }}>
        <LTIcon name={icon} size={15}
        style={{ color: hasActive ? "var(--lt-primary)" : "var(--lt-fg-3)" }} />
        <span style={{ flex: 1 }}>{group.group}</span>
        <LTIcon name={open ? "chevDown" : "chevron"} size={10}
        style={{ color: "var(--lt-fg-4)" }} />
      </button>
      {open &&
      <div style={{ display: "flex", flexDirection: "column", gap: 1, padding: "2px 0 4px" }}>
          {group.items.map((it) =>
        <button key={it.id} style={{
          ...railRow(it.active),
          padding: "5px 8px 5px 34px",
          fontSize: 12.5,
          background: it.active ? "var(--lt-primary-soft)" : "transparent",
          color: it.active ? "var(--lt-primary)" : "var(--lt-fg-2)",
          fontWeight: it.active ? 600 : 400
        }}>
              {it.label}
            </button>
        )}
        </div>
      }
    </div>);

}

function SectionFold({ title, badge, open = true, children }) {
  const [o, setO] = React.useState(open);
  return (
    <div style={{
      background: "var(--lt-bg-0)",
      border: "1px solid var(--lt-line-1)",
      borderRadius: "var(--lt-r-md)",
      boxShadow: "var(--lt-shadow-1)",
      overflow: "hidden"
    }}>
      <button onClick={() => setO(!o)} style={{
        width: "100%",
        display: "flex", alignItems: "center", gap: 8,
        padding: "9px 12px",
        background: "var(--lt-bg-1)",
        border: "none",
        borderBottom: o ? "1px solid var(--lt-line-1)" : "none",
        cursor: "pointer",
        color: "var(--lt-fg-1)"
      }}>
        <LTIcon name={o ? "chevDown" : "chevron"} size={10} style={{ color: "var(--lt-fg-3)" }} />
        <span style={{ fontSize: 12, fontWeight: 600 }}>{title}</span>
        {badge && <span style={{
          fontSize: 10, fontFamily: "var(--lt-font-mono)", color: "var(--lt-fg-3)",
          background: "var(--lt-bg-2)", padding: "1px 6px", borderRadius: 3
        }}>{badge}</span>}
      </button>
      {o && <div style={{ padding: "2px 0 4px" }}>{children}</div>}
    </div>);

}

function TagComboBox() {
  return (
    <div style={{ padding: "5px 16px 8px", opacity: "1" }}>
      <div style={{
        display: "flex", alignItems: "center", gap: 6,

        background: "var(--lt-bg-1)",
        border: "1px solid var(--lt-line-1)",
        borderRadius: "var(--lt-r-sm)", borderWidth: "1px", padding: "5px 8px"
      }}>
        <LTIcon name="search" size={12} style={{ color: "var(--lt-fg-3)" }} />
        <input placeholder="Tag filtern oder hinzufügen…" style={{
          flex: 1, border: "none", outline: "none", background: "transparent",
          fontSize: 12, color: "var(--lt-fg-1)"
        }} />
        <span style={{ fontSize: 10, color: "var(--lt-fg-4)", fontFamily: "var(--lt-font-mono)" }}>
          37 verfügbar
        </span>
      </div>
      <div style={{
        display: "flex", alignItems: "center", gap: 6, padding: "10px 0 4px",
        fontSize: 11, color: "var(--lt-fg-3)"
      }}>
        <span style={{ width: 6, height: 6, borderRadius: 3, background: "var(--lt-primary)" }} />
        Durchsucht
        <span style={{ fontFamily: "var(--lt-font-mono)", color: "var(--lt-fg-4)" }}>
          {LT_TAGS_INCLUDED.length}
        </span>
      </div>
    </div>);

}

function TagPills({ tags, kind }) {
  return (
    <div style={{
      padding: "0 16px 8px",
      display: "flex", flexWrap: "wrap", gap: 4
    }}>
      {tags.map((t) =>
      <span key={t} style={{
        display: "inline-flex", alignItems: "center", gap: 3,
        padding: "2px 4px 2px 7px",
        background: kind === "include" ? "var(--lt-primary-soft)" : "var(--lt-err-soft)",
        color: kind === "include" ? "var(--lt-g-700)" : "var(--lt-err)",
        border: `1px solid ${kind === "include" ? "var(--lt-primary-line)" : "var(--lt-err-line)"}`,
        borderRadius: 3,
        fontSize: 11,
        fontFamily: "var(--lt-font-mono)",
        lineHeight: 1.3
      }}>
          {t}
          <LTIcon name="x" size={8} style={{ opacity: 0.5 }} />
        </span>
      )}
    </div>);

}

function OptionRow({ label, on }) {
  return (
    <label style={{
      display: "flex", alignItems: "center", gap: 8, cursor: "pointer"
    }}>
      <span style={{
        width: 26, height: 14, borderRadius: 7,
        background: on ? "var(--lt-primary)" : "var(--lt-line-2)",
        position: "relative",
        flexShrink: 0
      }}>
        <span style={{
          position: "absolute", top: 1, left: on ? 13 : 1,
          width: 12, height: 12, borderRadius: 6,
          background: "white",
          boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
          transition: "left .15s"
        }} />
      </span>
      <span style={{ fontSize: 12 }}>{label}</span>
    </label>);

}

const DIM_LABEL = { rule: "Regel", tag: "Tag", volume: "Band" };

function ruleOf(r) {
  if (/ß/.test(r.found)) return "ß → ss";
  if (/ph/i.test(r.found)) return "ph → f";
  if (r.sugg.includes(" ") && !r.found.includes(" ")) return "Getrennt";
  if (r.found.toLowerCase() !== r.sugg.toLowerCase()) return "Fremdwort";
  return "Sonstige";
}

function matchRow(r, f) {
  if (!f) return true;
  if (f.dim === "tag") return r.tag === f.label;
  if (f.dim === "volume") return r.print.includes(f.label);
  if (f.dim === "rule") return ruleOf(r) === f.label;
  return true;
}

function ResultsPaneB() {
  const [filter, setFilter] = React.useState(null); // {dim,index,label,count,color}

  const onSelect = (dim, i, d, color) => {
    setFilter((prev) =>
    prev && prev.dim === dim && prev.index === i ?
    null :
    { dim, index: i, label: d.name, count: d.count, color });
  };

  const shownTotal = filter ? filter.count : LT_STATS.total;

  return (
    <>
      {/* Toolbar — info only */}
      <div style={{
        height: 44,
        padding: "0 16px",
        display: "flex", alignItems: "center", gap: 12,
        borderBottom: "1px solid var(--lt-line-1)",
        background: "var(--lt-bg-0)"
      }}>
        <h3 style={{ margin: 0, fontSize: 13, fontWeight: 600 }}>Ergebnisse</h3>
        <div style={{
          display: "flex", alignItems: "baseline", gap: 4,
          fontFamily: "var(--lt-font-mono)", fontSize: 12
        }}>
          <span style={{ fontWeight: 600 }}>{shownTotal}</span>
          <span style={{ color: "var(--lt-fg-3)" }}>Treffer</span>
          {!filter && <>
            <span style={{ color: "var(--lt-fg-4)", padding: "0 6px" }}>·</span>
            <span style={{ color: "var(--lt-fg-3)" }}>aus 3 842 Dateien</span>
            <span style={{ color: "var(--lt-fg-4)", padding: "0 6px" }}>·</span>
            <span style={{ color: "var(--lt-fg-3)" }}>4.17 s</span>
          </>}
          {filter && <span style={{ color: "var(--lt-fg-3)", paddingLeft: 4 }}>gefiltert</span>}
        </div>

        {filter &&
        <button onClick={() => setFilter(null)} style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          padding: "3px 7px 3px 8px",
          background: "var(--lt-bg-1)",
          border: "1px solid var(--lt-line-2)",
          borderRadius: "var(--lt-r-sm)",
          fontSize: 11.5, color: "var(--lt-fg-1)",
          cursor: "pointer"
        }}>
            <span style={{ width: 7, height: 7, borderRadius: 4, background: filter.color }} />
            <span style={{ color: "var(--lt-fg-3)" }}>{DIM_LABEL[filter.dim]}:</span>
            <span style={{ fontFamily: "var(--lt-font-mono)" }}>{filter.label}</span>
            <LTIcon name="x" size={9} style={{ opacity: 0.6 }} />
          </button>
        }

        <span style={{ flex: 1 }} />

        <div style={{
          display: "flex", alignItems: "center", gap: 6,
          padding: "5px 10px",
          background: "var(--lt-bg-1)",
          border: "1px solid var(--lt-line-1)",
          borderRadius: "var(--lt-r-sm)",
          fontSize: 12, color: "var(--lt-fg-3)",
          width: 220
        }}>
          <LTIcon name="filter" size={11} style={{ flexShrink: 0 }} />
          <input placeholder="Treffer filtern…" style={{
            flex: 1, minWidth: 0, border: "none", outline: "none", background: "transparent",
            fontSize: 12, color: "var(--lt-fg-1)"
          }} />
          <span className="lt-kbd" style={{ flexShrink: 0 }}>{kc("F")}</span>
        </div>
      </div>

      {/* Stat strip — hover for detail, click a bar to filter */}
      <div style={{
        display: "grid", gridTemplateColumns: "1.1fr 1.6fr 1.6fr 1fr",
        borderBottom: "1px solid var(--lt-line-1)",
        background: "var(--lt-bg-0)"
      }}>
        <BStat dim="rule" label="Top-Regel" value="ß → ss" sub="187 · 47%"
        data={LT_STATS.byRule} chartWidth={90} color="var(--lt-primary)"
        filter={filter} onSelect={onSelect} />
        <BStat dim="tag" label="Tags" value="7 betroffen" sub="bedeutung · 124"
        data={LT_STATS.byTag} chartWidth={150} color="var(--lt-info)"
        filter={filter} onSelect={onSelect} />
        <BStat dim="volume" label="Bände" value="7 Hefte" sub="Spitze Bd. 2, H. 13"
        data={LT_STATS.byVolume} chartWidth={150} color="var(--lt-warn)"
        filter={filter} onSelect={onSelect} />
        <BStat label="Wortliste" value="15 040" sub="100% genutzt"
        chart={<div style={{ width: 60 }}><HBar value={100} max={100} height={6} /></div>} noBorder />
      </div>

      <div className="agm-grid" style={{ flex: 1, overflow: "auto", background: "var(--lt-bg-0)" }}>
        <ResultsTableB filter={filter} />
      </div>

      <ResultsFooter total={shownTotal} />
    </>);

}

// Convention: action buttons = filled, config buttons/switches = outline
const btnFilledB = {
  display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 7,
  background: "var(--lt-primary)", color: "var(--lt-on-primary)",
  border: "1px solid var(--lt-primary)",
  height: 36, boxSizing: "border-box",
  padding: "0 14px", borderRadius: "var(--lt-r-md)",
  fontSize: 13, fontWeight: 600, cursor: "pointer"
};
const btnOutlineB = {
  display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 7,
  background: "var(--lt-bg-1)", color: "var(--lt-fg-2)",
  border: "1px solid var(--lt-line-1)",
  height: 36, boxSizing: "border-box",
  padding: "0 14px", borderRadius: "var(--lt-r-md)",
  fontSize: 13, fontWeight: 500, cursor: "pointer"
};

const pageSelect = {
  display: "inline-flex", alignItems: "center", gap: 5,
  padding: "4px 8px",
  background: "var(--lt-bg-1)",
  border: "1px solid var(--lt-line-1)",
  borderRadius: "var(--lt-r-sm)",
  color: "var(--lt-fg-1)", cursor: "pointer", fontSize: 12,
  fontFamily: "var(--lt-font-mono)"
};

function PageBtn({ dir, disabled }) {
  const double = dir === "first" || dir === "last";
  const left = dir === "first" || dir === "prev";
  return (
    <button disabled={disabled} style={{
      width: 26, height: 26,
      display: "inline-flex", alignItems: "center", justifyContent: "center",
      background: "transparent",
      border: "1px solid var(--lt-line-1)",
      borderRadius: "var(--lt-r-xs)",
      color: disabled ? "var(--lt-fg-4)" : "var(--lt-fg-2)",
      cursor: disabled ? "default" : "pointer",
      opacity: disabled ? 0.5 : 1
    }}>
      <span style={{ display: "inline-flex", transform: left ? "rotate(180deg)" : "none" }}>
        <LTIcon name="chevron" size={10} />
        {double && <LTIcon name="chevron" size={10} style={{ marginLeft: -5 }} />}
      </span>
    </button>);

}

function ResultsFooter({ total = 399 }) {
  const upper = Math.min(50, total);
  const pages = Math.max(1, Math.ceil(total / 50));
  return (
    <div style={{
      height: 48, flexShrink: 0,
      display: "flex", alignItems: "center", gap: 16,
      padding: "0 16px",
      borderTop: "1px solid var(--lt-line-1)",
      background: "var(--lt-bg-0)",
      fontSize: 12, color: "var(--lt-fg-2)",
      fontFamily: "var(--lt-font-sans)"
    }}>
      {/* Actions (filled) — left */}
      <button style={btnFilledB}><LTIcon name="download" size={13} /> CSV herunterladen</button>
      <button style={btnFilledB}><LTIcon name="file" size={13} /> Datei öffnen</button>

      <span style={{ flex: 1 }} />

      {/* Pagination — right */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ color: "var(--lt-fg-3)" }}>Seitengröße:</span>
        <button style={pageSelect}>50 <LTIcon name="chevDown" size={9} /></button>
      </div>
      <span style={{ fontFamily: "var(--lt-font-mono)", color: "var(--lt-fg-3)" }}>1–{upper} von {total}</span>
      <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
        <PageBtn dir="first" disabled />
        <PageBtn dir="prev" disabled />
        <span style={{ padding: "0 8px", fontFamily: "var(--lt-font-mono)" }}>Seite <b>1</b> von {pages}</span>
        <PageBtn dir="next" disabled={pages <= 1} />
        <PageBtn dir="last" disabled={pages <= 1} />
      </div>
    </div>);

}

const linkBtn = {
  background: "transparent", border: "none", color: "var(--lt-info)",
  fontSize: 12, cursor: "pointer", padding: 0
};

function BStat({ dim, label, value, sub, data, chartWidth = 150, color = "var(--lt-primary)", chart, noBorder, filter, onSelect }) {
  const activeIndex = filter && filter.dim === dim ? filter.index : null;
  return (
    <div style={{
      padding: "10px 16px",
      borderRight: noBorder ? "none" : "1px solid var(--lt-line-1)",
      display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10
    }}>
      <div>
        <div className="lt-eyebrow" style={{ fontSize: 10 }}>{label}</div>
        <div style={{ fontSize: 14, fontWeight: 600, marginTop: 1 }}>{value}</div>
        <div style={{ fontSize: 10.5, color: "var(--lt-fg-3)", fontFamily: "var(--lt-font-mono)" }}>{sub}</div>
      </div>
      {chart ? chart :
      <Sparkbars data={data} width={chartWidth} height={24} gap={2} color={color}
      interactive activeIndex={activeIndex}
      onSelect={(i) => onSelect && onSelect(dim, i, data[i], color)} />
      }
    </div>);

}

const RES_COLS = [
{ key: "sel", w: 42, type: "check" },
{ key: "file", label: "Datei", sort: "asc" },
{ key: "line", label: "Zeile", w: 72, align: "right" },
{ key: "tag", label: "Tag", w: 132 },
{ key: "found", label: "Gefunden", w: 122 },
{ key: "sugg", label: "Vorschlag", w: 150 },
{ key: "context", label: "Kontext" },
{ key: "print", label: "Quelle", w: 150 }];


function ResultsTableB({ filter }) {
  const rows = LT_RESULTS.filter((r) => matchRow(r, filter));
  return (
    <table className="agm-table" style={{
      width: "100%", borderCollapse: "collapse",
      fontFamily: "var(--lt-font-sans)", fontSize: 12.5,
      tableLayout: "fixed",
      background: "var(--lt-bg-0)"
    }}>
      <colgroup>
        {RES_COLS.map((c) => <col key={c.key} style={{ width: c.w ? c.w : "auto" }} />)}
      </colgroup>
      <thead>
        <tr>
          {RES_COLS.map((c) =>
          <th key={c.key} className="agm-th" style={{
            height: 40, padding: 0,
            borderBottom: "1px solid var(--lt-line-2)",
            background: "var(--lt-bg-0)",
            position: "sticky", top: 0, zIndex: 1,
            textAlign: "left"
          }}>
              {c.type === "check" ?
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%" }}>
                  <input type="checkbox" style={{ accentColor: "var(--lt-primary)" }} />
                </div> :
            c.align === "right" ?
            <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 6, height: "100%", padding: "0 12px" }}>
                  {c.sort && <LTIcon name="chevDown" size={10}
              style={{ color: "var(--lt-fg-2)", transform: c.sort === "asc" ? "rotate(180deg)" : "none" }} />}
                  <span style={{ fontSize: 12.5, fontWeight: 500, color: "var(--lt-fg-1)" }}>{c.label}</span>
                </div> :

            <div style={{ display: "flex", alignItems: "center", gap: 6, height: "100%", padding: "0 12px" }}>
                  <span style={{ fontSize: 12.5, fontWeight: 500, color: "var(--lt-fg-1)" }}>{c.label}</span>
                  {c.sort && <LTIcon name="chevDown" size={10}
              style={{ color: "var(--lt-fg-2)", transform: c.sort === "asc" ? "rotate(180deg)" : "none" }} />}
                  <span style={{ flex: 1 }} />
                  <LTIcon name="filter" size={11} className="agm-colmenu"
              style={{ color: "var(--lt-fg-3)", opacity: 0 }} />
                </div>
            }
              <span className="agm-resizer" />
            </th>
          )}
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 ?
        <tr>
            <td colSpan={RES_COLS.length} style={{
            padding: "28px 16px", textAlign: "center",
            color: "var(--lt-fg-3)", fontSize: 12.5
          }}>
              Keine Treffer für diesen Filter in den Beispieldaten.
            </td>
          </tr> :
        rows.map((r, i) =>
        <tr key={i} className="agm-row" style={{ borderBottom: "1px solid var(--lt-line-1)" }}>
            <td style={{ ...tdCellB, textAlign: "center" }}>
              <input type="checkbox" style={{ accentColor: "var(--lt-primary)" }} />
            </td>
            <td style={tdCellB}>
              <span style={{ fontFamily: "var(--lt-font-mono)" }}>{r.file}</span>
              <span style={{ color: "var(--lt-fg-4)", marginLeft: 6, fontSize: 11 }}>· {r.dir}</span>
            </td>
            <td style={{ ...tdCellB, textAlign: "right", fontFamily: "var(--lt-font-mono)", color: "var(--lt-fg-3)" }}>
              {r.line}
            </td>
            <td style={tdCellB}>
              <span style={{
              fontFamily: "var(--lt-font-mono)", fontSize: 11,
              padding: "1px 6px",
              background: "var(--lt-bg-2)", color: "var(--lt-fg-2)",
              borderRadius: 3
            }}>{r.tag}</span>
            </td>
            <td style={{ ...tdCellB, fontFamily: "var(--lt-font-mono)", color: "var(--lt-err)" }}>{r.found}</td>
            <td style={{ ...tdCellB }}><LTDiff a={r.found} b={r.sugg} /></td>
            <td style={{ ...tdCellB, color: "var(--lt-fg-2)", fontStyle: "italic", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {r.context}
            </td>
            <td style={{ ...tdCellB, color: "var(--lt-fg-3)", fontFamily: "var(--lt-font-mono)", fontSize: 11 }}>
              {r.print}
            </td>
          </tr>
        )}
      </tbody>
    </table>);

}

const tdCellB = {
  padding: "6px 12px",
  verticalAlign: "middle"
};

function StatusBarB() {
  return (
    <footer style={{
      gridArea: "stat",
      display: "flex", alignItems: "center",
      background: "var(--lt-bg-0)",
      borderTop: "1px solid var(--lt-line-1)",
      fontSize: 11,
      fontFamily: "var(--lt-font-mono)",
      color: "var(--lt-fg-3)"
    }}>
      <SBItem dot="var(--lt-primary)" k="Daten:" v="/mnt/data/wb_xml" />
      <SBItem k="Dateien:" v="3 842 · 147 MB" />
      <SBItem dot="var(--lt-warn)" k="LLM:" v="nicht konfiguriert" />
      <SBItem k="Letzter Lauf:" v="4.17 s" />
      <span style={{ flex: 1 }} />
      <SBItem v="TL0" />
      <SBItem v="DE" />
      <span style={{ padding: "0 12px", color: "var(--lt-fg-4)" }}>
        <span className="lt-kbd">{kc("K")}</span> Befehle
        <span style={{ padding: "0 8px" }}>·</span>
        <span className="lt-kbd">?</span> Hilfe
      </span>
      <span title="Version (aus package.json)" style={{
        display: "flex", alignItems: "center", padding: "0 12px", height: 32,
        borderLeft: "1px solid var(--lt-line-1)"
      }}>v{LT_VERSION}</span>
    </footer>);

}

function SBItem({ dot, k, v }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 6,
      padding: "0 10px", height: 32,
      borderRight: "1px solid var(--lt-line-1)"
    }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: 3, background: dot }} />}
      {k && <span style={{ color: "var(--lt-fg-4)" }}>{k}</span>}
      <span>{v}</span>
    </div>);

}

// ── Command palette (demo) ───────────────────────────────────────
function CommandPaletteB({ actions, onClose }) {
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState(0);
  const inputRef = React.useRef(null);

  React.useEffect(() => { inputRef.current && inputRef.current.focus(); }, []);

  const q = query.trim().toLowerCase();
  const filtered = q
    ? actions.filter((a) => (a.label + " " + a.group).toLowerCase().includes(q))
    : actions;

  React.useEffect(() => { setActive(0); }, [query]);

  const run = (a) => { if (!a) return; a.run(); onClose(); };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((i) => Math.min(i + 1, filtered.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((i) => Math.max(i - 1, 0)); }
    else if (e.key === "Enter") { e.preventDefault(); run(filtered[active]); }
  };

  // Group while preserving the flat (filtered) order for keyboard indexing.
  let flatIndex = -1;
  const groups = [];
  filtered.forEach((a) => {
    let g = groups.find((x) => x.name === a.group);
    if (!g) { g = { name: a.group, items: [] }; groups.push(g); }
    g.items.push({ a, idx: ++flatIndex });
  });

  return (
    <div
      onClick={onClose}
      style={{
        position: "absolute", inset: 0, zIndex: 200,
        background: "rgba(8, 12, 10, 0.42)",
        backdropFilter: "blur(1.5px)",
        display: "flex", justifyContent: "center", alignItems: "flex-start",
        paddingTop: "10%"
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 580, maxWidth: "86%",
          background: "var(--lt-bg-0)",
          border: "1px solid var(--lt-line-2)",
          borderRadius: "var(--lt-r-md)",
          boxShadow: "var(--lt-shadow-pop)",
          overflow: "hidden",
          display: "flex", flexDirection: "column"
        }}
      >
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          padding: "12px 14px",
          borderBottom: "1px solid var(--lt-line-1)"
        }}>
          <LTIcon name="search" size={15} style={{ color: "var(--lt-fg-3)" }} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Befehl, Modul, Tag…"
            style={{
              flex: 1, border: "none", outline: "none", background: "transparent",
              fontSize: 14, color: "var(--lt-fg-1)", fontFamily: "var(--lt-font-sans)"
            }}
          />
          <span className="lt-kbd">Esc</span>
        </div>

        <div style={{ maxHeight: 360, overflowY: "auto", padding: "6px 0" }}>
          {filtered.length === 0 && (
            <div style={{
              padding: "22px 16px", textAlign: "center",
              color: "var(--lt-fg-3)", fontSize: 13
            }}>Keine Treffer für „{query}"</div>
          )}
          {groups.map((g) => (
            <div key={g.name}>
              <div style={{
                padding: "8px 16px 4px", fontSize: 10.5, fontWeight: 600,
                letterSpacing: "0.06em", textTransform: "uppercase",
                color: "var(--lt-fg-4)", fontFamily: "var(--lt-font-mono)"
              }}>{g.name}</div>
              {g.items.map(({ a, idx }) => (
                <div
                  key={idx}
                  onMouseEnter={() => setActive(idx)}
                  onClick={() => run(a)}
                  style={{
                    display: "flex", alignItems: "center", gap: 11,
                    margin: "0 6px", padding: "8px 10px",
                    borderRadius: "var(--lt-r-sm)",
                    background: idx === active ? "var(--lt-bg-2)" : "transparent",
                    color: "var(--lt-fg-1)", fontSize: 13, cursor: "pointer"
                  }}
                >
                  <LTIcon name={a.icon} size={14} style={{ color: "var(--lt-fg-3)", flexShrink: 0 }} />
                  <span style={{ flex: 1 }}>{a.label}</span>
                  {a.hint && <span className="lt-kbd">{a.hint}</span>}
                  {idx === active && !a.hint && (
                    <span className="lt-kbd">↵</span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div style={{
          display: "flex", alignItems: "center", gap: 14,
          padding: "8px 14px",
          borderTop: "1px solid var(--lt-line-1)",
          fontSize: 11, color: "var(--lt-fg-4)", fontFamily: "var(--lt-font-mono)"
        }}>
          <span><span className="lt-kbd">↑</span> <span className="lt-kbd">↓</span> Navigation</span>
          <span><span className="lt-kbd">↵</span> Ausführen</span>
          <span style={{ flex: 1 }} />
          <span>Demo — Beispielaktionen</span>
        </div>
      </div>
    </div>
  );
}

function DemoToast({ msg }) {
  return (
    <div style={{
      position: "absolute", zIndex: 210,
      left: "50%", bottom: 52, transform: "translateX(-50%)",
      display: "inline-flex", alignItems: "center", gap: 9,
      padding: "9px 16px",
      background: "var(--lt-fg-1)", color: "var(--lt-bg-0)",
      borderRadius: "var(--lt-r-md)",
      boxShadow: "var(--lt-shadow-pop)",
      fontSize: 12.5, fontFamily: "var(--lt-font-sans)",
      whiteSpace: "nowrap"
    }}>
      <span style={{
        width: 7, height: 7, borderRadius: 4,
        background: "var(--lt-primary)", flexShrink: 0
      }} />
      {msg}
    </div>
  );
}

Object.assign(window, {
  VariantB,
  VB_SectionFold: SectionFold,
  VB_TagComboBox: TagComboBox,
  VB_TagPills: TagPills,
  VB_OptionRow: OptionRow,
  VB_ruleOf: ruleOf,
  VB_matchRow: matchRow,
  VB_kc: kc,
});