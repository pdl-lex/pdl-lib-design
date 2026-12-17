/* Mobile shell + shared building blocks for the LexoTerm mobile variants.
   Renders to fill a phone-sized artboard (390×844). No fake bezel — the
   artboard IS the screen. Provides:
   - MStatusBar   iOS-style status row
   - MHeader      hamburger + breadcrumb title
   - MMenu        left slide-in modal (nav + Layout + Dark mode live here)
   - MMenuGroup / MMenuRow  nav rows
   - MStats       collapsible statistics accordion (collapsed by default)
   - MFooter      slim status line
   All components attached to window for cross-file use. */

// ── Phone scaffold ─────────────────────────────────────────────────
function MPhone({ children }) {
  return (
    <div className="lt" style={{
      width: "100%", height: "100%",
      background: "var(--lt-bg-1)",
      color: "var(--lt-fg-1)",
      display: "flex", flexDirection: "column",
      position: "relative",
      overflow: "hidden",
      fontFamily: "var(--lt-font-sans)"
    }}>
      {children}
    </div>
  );
}

// ── iOS-ish status bar ─────────────────────────────────────────────
function MStatusBar() {
  return (
    <div style={{
      height: 44, flexShrink: 0,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 22px 0 26px",
      background: "var(--lt-bg-0)",
      fontFamily: "var(--lt-font-sans)"
    }}>
      <span style={{ fontSize: 14, fontWeight: 600, letterSpacing: "0.01em" }}>9:41</span>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {/* signal */}
        <svg width="17" height="11" viewBox="0 0 17 11" fill="var(--lt-fg-1)">
          <rect x="0" y="7" width="3" height="4" rx="0.6"/>
          <rect x="4.5" y="5" width="3" height="6" rx="0.6"/>
          <rect x="9" y="2.5" width="3" height="8.5" rx="0.6"/>
          <rect x="13.5" y="0" width="3" height="11" rx="0.6"/>
        </svg>
        {/* wifi */}
        <svg width="16" height="11" viewBox="0 0 16 11" fill="var(--lt-fg-1)">
          <path d="M8 2.2c2.6 0 5 1 6.8 2.7l1.2-1.3A11 11 0 0 0 8 .4 11 11 0 0 0 0 3.6l1.2 1.3A9.4 9.4 0 0 1 8 2.2z"/>
          <path d="M8 5.6c1.6 0 3.1.6 4.2 1.7l1.2-1.3A7.6 7.6 0 0 0 8 3.8a7.6 7.6 0 0 0-5.4 2.2l1.2 1.3A6 6 0 0 1 8 5.6z"/>
          <path d="M8 9l2-2.1A3 3 0 0 0 6 6.9L8 9z"/>
        </svg>
        {/* battery */}
        <svg width="26" height="12" viewBox="0 0 26 12" fill="none">
          <rect x="0.5" y="0.5" width="22" height="11" rx="3" stroke="var(--lt-fg-1)" opacity="0.4"/>
          <rect x="2" y="2" width="17" height="8" rx="1.6" fill="var(--lt-fg-1)"/>
          <rect x="24" y="4" width="1.5" height="4" rx="0.75" fill="var(--lt-fg-1)" opacity="0.4"/>
        </svg>
      </div>
    </div>
  );
}

// ── Header with hamburger ──────────────────────────────────────────
function MHeader({ crumbs = [], onMenu, right }) {
  return (
    <header style={{
      height: 52, flexShrink: 0,
      display: "flex", alignItems: "center", gap: 10,
      padding: "0 8px 0 6px",
      background: "var(--lt-bg-0)",
      borderBottom: "1px solid var(--lt-line-1)"
    }}>
      <button onClick={onMenu} aria-label="Menü öffnen" style={{
        width: 44, height: 44, flexShrink: 0,
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        background: "transparent", border: "none",
        color: "var(--lt-fg-1)", cursor: "pointer"
      }}>
        <LTIcon name="menu" size={20} />
      </button>
      <LTLogo size={17} />
      <div style={{ display: "flex", alignItems: "baseline", gap: 6, flex: 1, minWidth: 0, overflow: "hidden" }}>
        {crumbs.map((c, i) => (
          <React.Fragment key={i}>
            {i > 0 && <span style={{ color: "var(--lt-fg-4)", fontSize: 13 }}>/</span>}
            <span style={{
              fontSize: 14,
              fontWeight: i === crumbs.length - 1 ? 600 : 400,
              color: i === crumbs.length - 1 ? "var(--lt-fg-1)" : "var(--lt-fg-3)",
              whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis"
            }}>{c}</span>
          </React.Fragment>
        ))}
      </div>
      {right}
    </header>
  );
}

// ── Slide-in menu modal ────────────────────────────────────────────
function MMenu({ open, onClose, title = "Menü", children }) {
  return (
    <div style={{
      position: "absolute", inset: 0, zIndex: 100,
      pointerEvents: open ? "auto" : "none"
    }}>
      {/* backdrop */}
      <div onClick={onClose} style={{
        position: "absolute", inset: 0,
        background: "rgba(8, 12, 10, 0.44)",
        opacity: open ? 1 : 0,
        transition: "opacity .2s ease"
      }} />
      {/* panel */}
      <div style={{
        position: "absolute", top: 0, bottom: 0, left: 0,
        width: 316, maxWidth: "86%",
        background: "var(--lt-bg-0)",
        borderRight: "1px solid var(--lt-line-1)",
        boxShadow: "var(--lt-shadow-pop)",
        display: "flex", flexDirection: "column",
        transform: open ? "translateX(0)" : "translateX(-100%)",
        transition: "transform .24s cubic-bezier(.4,0,.2,1)"
      }}>
        <div style={{
          height: 52, flexShrink: 0,
          display: "flex", alignItems: "center", gap: 10,
          padding: "0 8px 0 18px",
          borderBottom: "1px solid var(--lt-line-1)"
        }}>
          <LTLogo size={17} />
          <span style={{ flex: 1, fontSize: 15, fontWeight: 600 }}>{title}</span>
          <button onClick={onClose} aria-label="Schließen" style={{
            width: 40, height: 40,
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            background: "transparent", border: "none",
            color: "var(--lt-fg-2)", cursor: "pointer"
          }}>
            <LTIcon name="x" size={16} />
          </button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "10px 0" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

function MMenuLabel({ children }) {
  return (
    <div className="lt-eyebrow" style={{ padding: "12px 18px 6px", fontSize: 10.5 }}>
      {children}
    </div>
  );
}

function MMenuRow({ icon, letter, label, active, sub, onClick, indent }) {
  return (
    <button onClick={onClick} style={{
      width: "100%", minHeight: 46,
      display: "flex", alignItems: "center", gap: 12,
      padding: indent ? "8px 18px 8px 46px" : "8px 18px",
      background: active ? "var(--lt-primary-soft)" : "transparent",
      border: "none",
      borderLeft: active ? "3px solid var(--lt-primary)" : "3px solid transparent",
      color: active ? "var(--lt-primary)" : "var(--lt-fg-1)",
      cursor: "pointer", textAlign: "left",
      fontWeight: active ? 600 : 400
    }}>
      {icon && <LTIcon name={icon} size={17} style={{ color: active ? "var(--lt-primary)" : "var(--lt-fg-3)", flexShrink: 0 }} />}
      {letter && <span className="lt-serif" style={{
        width: 22, textAlign: "center", fontSize: 18, fontWeight: 600, flexShrink: 0,
        color: active ? "var(--lt-primary)" : "var(--lt-fg-3)"
      }}>{letter}</span>}
      <span style={{ flex: 1, fontSize: 14.5 }}>{label}</span>
      {sub && <span style={{ fontSize: 11, fontFamily: "var(--lt-font-mono)", color: "var(--lt-fg-4)" }}>{sub}</span>}
    </button>
  );
}

// Toggle row (dark mode) for inside the menu
function MMenuToggle({ label, on, onChange, icon }) {
  return (
    <button onClick={() => onChange(!on)} style={{
      width: "100%", minHeight: 46,
      display: "flex", alignItems: "center", gap: 12,
      padding: "8px 18px",
      background: "transparent", border: "none",
      borderLeft: "3px solid transparent",
      color: "var(--lt-fg-1)", cursor: "pointer", textAlign: "left"
    }}>
      {icon && <LTIcon name={icon} size={17} style={{ color: "var(--lt-fg-3)", flexShrink: 0 }} />}
      <span style={{ flex: 1, fontSize: 14.5 }}>{label}</span>
      <span style={{
        width: 40, height: 24, borderRadius: 12,
        background: on ? "var(--lt-primary)" : "var(--lt-line-2)",
        position: "relative", flexShrink: 0, transition: "background .15s"
      }}>
        <span style={{
          position: "absolute", top: 2, left: on ? 18 : 2,
          width: 20, height: 20, borderRadius: 10, background: "white",
          boxShadow: "0 1px 3px rgba(0,0,0,0.25)", transition: "left .15s"
        }} />
      </span>
    </button>
  );
}

// Segmented control sized for touch, used inside the menu (Layout)
function MSegmented({ options, value, onChange }) {
  return (
    <div style={{
      display: "flex", gap: 4, padding: 3, margin: "2px 18px 8px",
      background: "var(--lt-bg-2)", border: "1px solid var(--lt-line-1)",
      borderRadius: "var(--lt-r-md)"
    }}>
      {options.map((opt) => {
        const active = opt === value;
        return (
          <button key={opt} onClick={() => onChange(opt)} style={{
            flex: 1, height: 36, border: "none", cursor: "pointer",
            fontSize: 12.5, fontWeight: active ? 600 : 500,
            borderRadius: "var(--lt-r-sm)",
            background: active ? "var(--lt-bg-0)" : "transparent",
            color: active ? "var(--lt-fg-1)" : "var(--lt-fg-3)",
            boxShadow: active ? "var(--lt-shadow-1)" : "none"
          }}>{opt}</button>
        );
      })}
    </div>
  );
}

// ── Collapsible statistics accordion (collapsed by default) ────────
function MStats({ summary, children, defaultOpen = false }) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div style={{
      background: "var(--lt-bg-0)",
      borderBottom: "1px solid var(--lt-line-1)"
    }}>
      <button onClick={() => setOpen(!open)} style={{
        width: "100%", minHeight: 46,
        display: "flex", alignItems: "center", gap: 10,
        padding: "0 16px",
        background: "transparent", border: "none",
        color: "var(--lt-fg-1)", cursor: "pointer", textAlign: "left"
      }}>
        <LTIcon name="chart" size={15} style={{ color: "var(--lt-fg-3)", flexShrink: 0 }} />
        <span style={{ fontSize: 13.5, fontWeight: 600 }}>Statistik</span>
        {summary && <span style={{
          fontSize: 11.5, fontFamily: "var(--lt-font-mono)", color: "var(--lt-fg-3)"
        }}>{summary}</span>}
        <span style={{ flex: 1 }} />
        <LTIcon name={open ? "chevDown" : "chevron"} size={12} style={{ color: "var(--lt-fg-3)" }} />
      </button>
      {open && <div style={{ padding: "2px 12px 14px" }}>{children}</div>}
    </div>
  );
}

// A single stat card for the mobile stats grid
function MStatCard({ label, value, sub, mono }) {
  return (
    <div style={{
      padding: "10px 12px",
      background: "var(--lt-bg-1)",
      border: "1px solid var(--lt-line-1)",
      borderRadius: "var(--lt-r-md)"
    }}>
      <div className="lt-eyebrow" style={{ fontSize: 9.5 }}>{label}</div>
      <div style={{ fontSize: 17, fontWeight: 600, marginTop: 2, fontFamily: mono ? "var(--lt-font-mono)" : "inherit" }}>{value}</div>
      {sub && <div style={{ fontSize: 10.5, color: "var(--lt-fg-3)", fontFamily: "var(--lt-font-mono)", marginTop: 1 }}>{sub}</div>}
    </div>
  );
}

// ── Section header for stacked panes ───────────────────────────────
function MSectionHead({ eyebrow, title, meta, right }) {
  return (
    <div style={{
      padding: "13px 16px 12px",
      background: "var(--lt-bg-2)",
      borderBottom: "1px solid var(--lt-line-1)",
      display: "flex", alignItems: "flex-start", gap: 10
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        {eyebrow && <div className="lt-eyebrow" style={{ marginBottom: 3, fontSize: 10 }}>{eyebrow}</div>}
        <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
          {title}
        </div>
        {meta && <div style={{ marginTop: 5, fontSize: 12, color: "var(--lt-fg-3)", lineHeight: 1.45 }}>{meta}</div>}
      </div>
      {right}
    </div>
  );
}

// ── Slim footer status line ────────────────────────────────────────
function MFooter({ children }) {
  return (
    <footer style={{
      flexShrink: 0,
      display: "flex", alignItems: "center", gap: 8,
      height: 34, padding: "0 16px",
      background: "var(--lt-bg-0)",
      borderTop: "1px solid var(--lt-line-1)",
      fontSize: 11, fontFamily: "var(--lt-font-mono)", color: "var(--lt-fg-3)",
      overflow: "hidden", whiteSpace: "nowrap"
    }}>
      {children}
    </footer>
  );
}

function MDot({ color }) {
  return <span style={{ width: 6, height: 6, borderRadius: 3, background: color, flexShrink: 0 }} />;
}

Object.assign(window, {
  MPhone, MStatusBar, MHeader, MMenu, MMenuLabel, MMenuRow, MMenuToggle,
  MSegmented, MStats, MStatCard, MSectionHead, MFooter, MDot,
});
