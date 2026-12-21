// Mobil-Ansicht (KONVENTIONEN.md §20): unter 640 px wird die Workbench zu einer gestapelten,
// scrollbaren Spalte. Kopfzeile (Menü, Pfad, Hauptaktion) → Parameter → Ergebnis → Statuszeile;
// Navigation, Stapelfolge, Hell/Dunkel, Sprache und Konto stehen im Menü, das von links einfährt.
// Das Tool liefert nur die Inhalte, das Gerüst ist in allen Werkzeugen dasselbe.
import { useCallback, useEffect, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Icon, Logo, type IconName } from './icons.js'
import { StatusBar } from './StatusBar.js'

export type StackOrder = 'params' | 'results'

/** Gemerkte Stapelfolge (localStorage), Schlüssel mit Tool-Präfix, z. B. `dictgraph.mobileOrder`. */
export function useStackOrder(key: string, initial: StackOrder = 'params'): [StackOrder, (order: StackOrder) => void] {
  const [order, setOrder] = useState<StackOrder>(() => {
    try {
      const v = localStorage.getItem(key)
      return v === 'params' || v === 'results' ? v : initial
    } catch {
      return initial
    }
  })
  const set = useCallback((next: StackOrder) => {
    setOrder(next)
    try { localStorage.setItem(key, next) } catch { /* privates Fenster */ }
  }, [key])
  return [order, set]
}

export interface MobileNavItem {
  label: string
  /** Handoff-Name oder lucide-Icon; in Gruppen ohne Wirkung. */
  icon?: IconName | LucideIcon
  active?: boolean
  disabled?: boolean
  /** Kleine Angabe rechts, z. B. die Zahl laufender Jobs. */
  sub?: ReactNode
  /** Adresse der Ansicht (`routeHref`), damit „In neuem Tab öffnen“ geht. */
  href?: string
  onSelect?: () => void
}

/** Aufklappbare Gruppe der Navigation; die Gruppe der aktiven Seite ist beim Öffnen aufgeklappt. */
export interface MobileNavGroup {
  label: string
  icon?: IconName | LucideIcon
  items: readonly MobileNavItem[]
}

export interface MobileLabels {
  openMenu: string
  close: string
  navigation: string
  layout: string
  paramsFirst: string
  resultsFirst: string
  appearance: string
  dark: string
  language: string
  actions: string
  account: string
}

const LABELS: MobileLabels = {
  openMenu: 'Menü öffnen', close: 'Schließen', navigation: 'Navigation',
  layout: 'Anordnung', paramsFirst: 'Parameter oben', resultsFirst: 'Ergebnisse oben',
  appearance: 'Darstellung', dark: 'Dunkler Modus', language: 'Sprache', actions: 'Aktionen', account: 'Konto',
}

function AnyIcon({ icon, size, style }: { icon: IconName | LucideIcon; size: number; style?: CSSProperties }) {
  return typeof icon === 'string' ? <Icon name={icon} size={size} style={style} /> : <Icon icon={icon} size={size} style={style} />
}

// ── Menü-Bausteine ──────────────────────────────────────────────────────────

export function MobileMenuLabel({ children }: { children: ReactNode }) {
  return <div className="lt-eyebrow" style={{ padding: '12px 18px 6px', fontSize: 10.5 }}>{children}</div>
}

/** Zeile im Menü, 46 px hoch. Ohne `onSelect` nur Anzeige (z. B. der Benutzername). */
export function MobileMenuRow({ icon, label, active, disabled, sub, href, onSelect, indent, expanded }: MobileNavItem & {
  indent?: boolean
  /** Nur für Zeilen, die etwas aufklappen. */
  expanded?: boolean
}) {
  const style: CSSProperties = {
    width: '100%', minHeight: 46, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 12,
    padding: indent ? '8px 18px 8px 46px' : '8px 18px', textAlign: 'left', textDecoration: 'none',
    background: active ? 'var(--lt-primary-soft)' : 'transparent', border: 'none',
    borderLeft: `3px solid ${active ? 'var(--lt-primary)' : 'transparent'}`,
    color: disabled ? 'var(--lt-fg-4)' : active ? 'var(--lt-primary)' : 'var(--lt-fg-1)',
    fontFamily: 'inherit', fontWeight: active ? 600 : 400, cursor: onSelect && !disabled ? 'pointer' : 'default',
  }
  const content = (
    <>
      {icon && <AnyIcon icon={icon} size={17} style={{ color: active ? 'var(--lt-primary)' : 'var(--lt-fg-3)' }} />}
      <span style={{ flex: 1, minWidth: 0, fontSize: 14.5 }}>{label}</span>
      {sub != null && <span style={{ fontSize: 11, fontFamily: 'var(--lt-font-mono)', color: 'var(--lt-fg-4)' }}>{sub}</span>}
    </>
  )
  if (!onSelect) return <div style={style}>{content}</div>
  if (href && !disabled) {
    const follow = (event: MouseEvent) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      onSelect()
    }
    return <a href={href} onClick={follow} aria-current={active ? 'page' : undefined} style={style}>{content}</a>
  }
  return (
    <button
      type="button" onClick={onSelect} disabled={disabled} style={style} aria-expanded={expanded}
      aria-current={active && expanded === undefined ? 'page' : undefined}
    >
      {content}
    </button>
  )
}

function MenuToggle({ label, on, onChange, icon }: { label: string; on: boolean; onChange: () => void; icon: IconName }) {
  return (
    <button type="button" role="switch" aria-checked={on} onClick={onChange} style={{
      width: '100%', minHeight: 46, display: 'flex', alignItems: 'center', gap: 12,
      padding: '8px 18px', background: 'transparent', border: 'none', fontFamily: 'inherit',
      borderLeft: '3px solid transparent', color: 'var(--lt-fg-1)', cursor: 'pointer', textAlign: 'left',
    }}>
      <Icon name={icon} size={17} style={{ color: 'var(--lt-fg-3)' }} />
      <span style={{ flex: 1, fontSize: 14.5 }}>{label}</span>
      <span style={{
        width: 40, height: 24, borderRadius: 12, position: 'relative', flexShrink: 0,
        background: on ? 'var(--lt-primary)' : 'var(--lt-line-2)', transition: 'background .15s',
      }}>
        <span style={{
          position: 'absolute', top: 2, left: on ? 18 : 2, width: 20, height: 20, borderRadius: 10,
          background: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.25)', transition: 'left .15s',
        }} />
      </span>
    </button>
  )
}

function MenuSegmented<T extends string>({ label, options, value, onChange }: {
  label: string; options: readonly { value: T; label: string }[]; value: T; onChange: (v: T) => void
}) {
  return (
    <div role="radiogroup" aria-label={label} style={{
      display: 'flex', gap: 4, padding: 3, margin: '2px 18px 8px',
      background: 'var(--lt-bg-2)', border: '1px solid var(--lt-line-1)', borderRadius: 'var(--lt-r-md)',
    }}>
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button key={opt.value} type="button" role="radio" aria-checked={active} onClick={() => onChange(opt.value)} style={{
            flex: 1, height: 36, border: 'none', cursor: 'pointer', fontSize: 12.5, fontFamily: 'inherit',
            fontWeight: active ? 600 : 500, borderRadius: 'var(--lt-r-sm)',
            background: active ? 'var(--lt-bg-0)' : 'transparent',
            color: active ? 'var(--lt-fg-1)' : 'var(--lt-fg-3)',
            boxShadow: active ? 'var(--lt-shadow-1)' : 'none',
          }}>{opt.label}</button>
        )
      })}
    </div>
  )
}

const MenuDivider = ({ inset }: { inset?: boolean }) => (
  <div style={{ height: 1, background: 'var(--lt-line-1)', margin: inset ? '6px 18px' : '10px 0' }} />
)

/** Hauptaktion in der Kopfzeile (Prüfen, Vorhersagen …), je Ansicht höchstens eine. */
export function MobileAction({ icon = 'play', disabled, busy, onClick, children }: {
  icon?: IconName; disabled?: boolean; busy?: boolean; onClick: () => void; children: ReactNode
}) {
  return (
    <button type="button" onClick={onClick} disabled={disabled || busy} style={{
      display: 'inline-flex', alignItems: 'center', gap: 6, height: 36, padding: '0 14px', marginRight: 4,
      background: 'var(--lt-primary)', color: 'var(--lt-on-primary)', border: 'none',
      borderRadius: 'var(--lt-r-md)', fontSize: 13, fontWeight: 600, fontFamily: 'inherit', whiteSpace: 'nowrap',
      cursor: disabled || busy ? 'default' : 'pointer', opacity: disabled || busy ? 0.6 : 1, flexShrink: 0,
    }}>
      <Icon name={icon} size={12} /> {children}
    </button>
  )
}

/** Parameter-Bereich: derselbe Modulkopf wie am Desktop, darunter die Karten, optional die Aktionszeile. */
export function MobileParams({ eyebrow, title, tag, description, footer, bare, children }: {
  eyebrow?: ReactNode; title: ReactNode; tag?: ReactNode; description?: ReactNode; footer?: ReactNode
  /** Der Inhalt bringt Innenabstand und Anordnung selbst mit. */
  bare?: boolean
  children?: ReactNode
}) {
  return (
    <section style={{ background: 'var(--lt-bg-2)', borderBottom: '1px solid var(--lt-line-1)' }}>
      <div style={{ padding: '13px 16px 12px', borderBottom: '1px solid var(--lt-line-1)' }}>
        {eyebrow && <div className="lt-eyebrow" style={{ marginBottom: 3, fontSize: 10 }}>{eyebrow}</div>}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
          <h2 style={{ margin: 0, fontSize: 19, fontWeight: 600 }}>{title}</h2>
          {tag && <span style={{ fontSize: 11.5, color: 'var(--lt-fg-3)', fontFamily: 'var(--lt-font-mono)' }}>{tag}</span>}
        </div>
        {description && <div style={{ marginTop: 5, fontSize: 12, color: 'var(--lt-fg-3)', lineHeight: 1.45 }}>{description}</div>}
      </div>
      {bare ? children : children != null && (
        <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>{children}</div>
      )}
      {footer && (
        <div style={{
          padding: '10px 12px', display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center',
          borderTop: '1px solid var(--lt-line-1)',
        }}>{footer}</div>
      )}
    </section>
  )
}

/**
 * Feste Höhe für Flächen, die sich ihren Platz sonst vom Raster holen (Diagramm, Graph, 3D, AG Grid).
 * Bleibt unter der Bildschirmhöhe, damit man daneben und darunter weiterscrollen kann.
 */
export function MobileFill({ height = '68dvh', style, children }: { height?: string | number; style?: CSSProperties; children: ReactNode }) {
  return (
    <div style={{
      position: 'relative', height, minHeight: 280, display: 'flex', flexDirection: 'column',
      minWidth: 0, overflow: 'hidden', ...style,
    }}>{children}</div>
  )
}

/** Feld einer Ergebnis-Karte; das erste mit `heading` steht als Titel oben. */
export interface MobileCardField<T> {
  key: string
  label: string
  render: (row: T) => ReactNode
  heading?: boolean
  mono?: boolean
}

/**
 * Tabelle als Kartenliste: je Zeile eine Karte, erst 30, dann „Mehr anzeigen“. Sortieren und
 * Filtern macht das Tool vorher, es übergibt nur die sichtbaren Zeilen. Leere Felder entfallen.
 */
export function MobileCards<T>({
  rows, rowKey, fields, empty = 'Keine Einträge.', page = 30, moreLabel = (rest) => `Mehr anzeigen (${rest} weitere)`,
  selected, onToggle, selectLabel = 'Auswählen',
}: {
  rows: readonly T[]
  rowKey: (row: T, index: number) => string
  fields: readonly MobileCardField<T>[]
  empty?: ReactNode
  page?: number
  moreLabel?: (rest: number) => string
  /** Mehrfachauswahl: Schlüssel der gewählten Zeilen. */
  selected?: ReadonlySet<string>
  onToggle?: (key: string) => void
  selectLabel?: string
}) {
  const [shown, setShown] = useState(page)
  if (rows.length === 0) {
    return <div style={{ padding: '30px 16px', textAlign: 'center', color: 'var(--lt-fg-3)', fontSize: 13 }}>{empty}</div>
  }
  const heading = fields.find((f) => f.heading)
  const rest = fields.filter((f) => f !== heading)
  const blank = (v: ReactNode) => v === null || v === undefined || v === '' || typeof v === 'boolean'
  return (
    <div style={{ background: 'var(--lt-bg-0)' }}>
      {rows.slice(0, shown).map((row, i) => {
        const key = rowKey(row, i)
        return (
          <div key={key} style={{
            padding: '12px 16px', borderBottom: '1px solid var(--lt-line-1)', display: 'flex', flexDirection: 'column', gap: 7,
            background: selected?.has(key) ? 'var(--lt-primary-soft)' : undefined,
          }}>
            {(heading || onToggle) && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                {onToggle && (
                  <label style={{ display: 'inline-flex', padding: 12, margin: -12, marginRight: -6, cursor: 'pointer' }}>
                    <input
                      type="checkbox" checked={selected?.has(key) ?? false} onChange={() => onToggle(key)} aria-label={selectLabel}
                      style={{ width: 18, height: 18, margin: 0, accentColor: 'var(--lt-primary)' }}
                    />
                  </label>
                )}
                {heading && (
                  <div style={{
                    flex: 1, minWidth: 0, fontSize: 13.5, fontWeight: 600, overflowWrap: 'anywhere',
                    fontFamily: heading.mono ? 'var(--lt-font-mono)' : 'inherit',
                  }}>{heading.render(row)}</div>
                )}
              </div>
            )}
            {rest.map((f) => {
              const value = f.render(row)
              if (blank(value)) return null
              return (
                <div key={f.key} style={{ display: 'flex', gap: 10, fontSize: 12.5, minWidth: 0 }}>
                  {f.label && (
                    <span className="lt-eyebrow" style={{
                      fontSize: 9.5, flex: '0 0 108px', paddingTop: 3, letterSpacing: '0.04em', overflowWrap: 'anywhere',
                    }}>{f.label}</span>
                  )}
                  <div style={{
                    flex: 1, minWidth: 0, color: 'var(--lt-fg-2)', overflowWrap: 'anywhere',
                    fontFamily: f.mono ? 'var(--lt-font-mono)' : 'inherit',
                  }}>{value}</div>
                </div>
              )
            })}
          </div>
        )
      })}
      {rows.length > shown && (
        <button type="button" onClick={() => setShown(shown + page)} style={{
          width: '100%', minHeight: 46, background: 'var(--lt-bg-1)', border: 'none', fontFamily: 'inherit',
          borderBottom: '1px solid var(--lt-line-1)', color: 'var(--lt-primary)',
          fontSize: 13, fontWeight: 600, cursor: 'pointer',
        }}>{moreLabel(rows.length - shown)}</button>
      )}
    </div>
  )
}

// ── Gerüst ──────────────────────────────────────────────────────────────────

export function MobileWorkbench({
  brand = 'Tools', suite = 'LexoTerm Tools', title, action, nav, foot = [], order = 'params', onOrder, theme, onToggleTheme,
  language, extra, account, params, children, status, statusEnd, version, labels,
}: {
  /** Erster Teil des Pfads in der Kopfzeile. */
  brand?: string
  /** Name im Kopf des Menüs. */
  suite?: string
  title: ReactNode
  /** Hauptaktion (`MobileAction`). */
  action?: ReactNode
  nav: readonly (MobileNavItem | MobileNavGroup)[]
  /** API-Referenz, Informationen, Einstellungen (wie `RailFoot`). */
  foot?: readonly MobileNavItem[]
  order?: StackOrder
  /** Fehlt er oder gibt es keine Parameter, entfällt der Schalter im Menü. */
  onOrder?: (order: StackOrder) => void
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  language?: { value: string; options: readonly { value: string; label: string }[]; onChange: (value: string) => void }
  /** Weitere Aktionen im Menü („Export“, „Alles zurücksetzen“); schließen das Menü. */
  extra?: readonly MobileNavItem[]
  /** Zeilen (`MobileMenuRow`) unter „Konto“. */
  account?: ReactNode
  /** Parameter-Bereich, meist `MobileParams`. */
  params?: ReactNode
  /** Ergebnis bzw. Seite. */
  children: ReactNode
  /** `StatusItem`s: höchstens zwei, mehr passt nicht. */
  status?: ReactNode
  statusEnd?: ReactNode
  version?: string
  labels?: Partial<MobileLabels>
}) {
  const text = { ...LABELS, ...labels }
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  const canReorder = params != null && params !== false && onOrder !== undefined
  const results = <div key="results" style={{ minWidth: 0 }}>{children}</div>
  const config = params ? <div key="params" style={{ minWidth: 0 }}>{params}</div> : null

  return (
    <div style={{
      position: 'fixed', inset: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden',
      background: 'var(--lt-bg-1)', color: 'var(--lt-fg-1)',
    }}>
      <header style={{
        height: 52, flexShrink: 0, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 10,
        padding: '0 8px 0 6px', background: 'var(--lt-bg-0)', borderBottom: '1px solid var(--lt-line-1)',
      }}>
        <button type="button" onClick={() => setOpen(true)} aria-label={text.openMenu} aria-expanded={open} style={{
          width: 44, height: 44, flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          background: 'transparent', border: 'none', color: 'var(--lt-fg-1)', cursor: 'pointer',
        }}>
          <Icon name="menu" size={20} />
        </button>
        <Logo size={17} />
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, flex: 1, minWidth: 0, overflow: 'hidden' }}>
          <span style={{ fontSize: 14, color: 'var(--lt-fg-3)', whiteSpace: 'nowrap' }}>{brand}</span>
          <span style={{ color: 'var(--lt-fg-4)', fontSize: 13 }}>/</span>
          <span style={{ fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</span>
        </div>
        {action}
      </header>

      {/* Kein <main>: das bringt der Inhalt mit (z. B. TextPage). */}
      <div style={{ flex: 1, minHeight: 0, overflowY: 'auto', overflowX: 'hidden' }}>
        {order === 'results' && canReorder ? [results, config] : [config, results]}
      </div>

      <StatusBar height={34} style={{ flexShrink: 0 }} end={statusEnd} version={version}>{status}</StatusBar>

      <MobileMenu
        open={open} onClose={close} suite={suite} nav={nav} foot={foot} text={text}
        order={canReorder ? order : undefined} onOrder={onOrder}
        theme={theme} onToggleTheme={onToggleTheme} language={language} extra={extra} account={account}
      />
    </div>
  )
}

const isGroup = (entry: MobileNavItem | MobileNavGroup): entry is MobileNavGroup => 'items' in entry

function MobileMenu({ open, onClose, suite, nav, foot, text, order, onOrder, theme, onToggleTheme, language, extra, account }: {
  open: boolean; onClose: () => void; suite: string
  nav: readonly (MobileNavItem | MobileNavGroup)[]; foot: readonly MobileNavItem[]; text: MobileLabels
  order?: StackOrder; onOrder?: (order: StackOrder) => void
  theme: 'light' | 'dark'; onToggleTheme: () => void
  language?: { value: string; options: readonly { value: string; label: string }[]; onChange: (value: string) => void }
  extra?: readonly MobileNavItem[]
  account?: ReactNode
}) {
  const activeGroup = nav.filter(isGroup).find((g) => g.items.some((it) => it.active))?.label ?? null
  const [openGroup, setOpenGroup] = useState<string | null>(activeGroup)
  // Nach einem Seitenwechsel (auch über einen Verweis im Inhalt) steht die passende Gruppe offen.
  const [seenGroup, setSeenGroup] = useState(activeGroup)
  if (seenGroup !== activeGroup) { setSeenGroup(activeGroup); setOpenGroup(activeGroup) }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const pick = (item: MobileNavItem): MobileNavItem => ({
    ...item, onSelect: () => { item.onSelect?.(); onClose() },
  })

  return (
    // `visibility` hält das geschlossene Menü aus der Tab-Reihenfolge und aus Screenreadern heraus.
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100, visibility: open ? 'visible' : 'hidden',
      transition: `visibility 0s linear ${open ? '0s' : '.24s'}`,
    }}>
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0, background: 'rgba(8,12,10,0.44)',
        opacity: open ? 1 : 0, transition: 'opacity .2s ease',
      }} />
      <div role="dialog" aria-modal="true" aria-label={text.navigation} style={{
        position: 'absolute', top: 0, bottom: 0, left: 0, width: 316, maxWidth: '86%',
        background: 'var(--lt-bg-0)', borderRight: '1px solid var(--lt-line-1)',
        boxShadow: open ? 'var(--lt-shadow-pop)' : 'none', display: 'flex', flexDirection: 'column',
        transform: open ? 'translateX(0)' : 'translateX(-100%)',
        transition: 'transform .24s cubic-bezier(.4,0,.2,1)',
      }}>
        <div style={{
          height: 52, flexShrink: 0, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 10,
          padding: '0 8px 0 18px', borderBottom: '1px solid var(--lt-line-1)',
        }}>
          <Logo size={17} />
          <span style={{ flex: 1, fontSize: 15, fontWeight: 600 }}>{suite}</span>
          <button type="button" onClick={onClose} aria-label={text.close} style={{
            width: 44, height: 44, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            background: 'transparent', border: 'none', color: 'var(--lt-fg-2)', cursor: 'pointer',
          }}>
            <Icon name="x" size={16} />
          </button>
        </div>
        <nav aria-label={text.navigation} style={{ flex: 1, overflowY: 'auto', padding: '10px 0' }}>
          <MobileMenuLabel>{text.navigation}</MobileMenuLabel>
          {nav.map((entry) => {
            if (!isGroup(entry)) return <MobileMenuRow key={entry.label} {...pick(entry)} />
            const isOpen = openGroup === entry.label
            return (
              <div key={entry.label}>
                <MobileMenuRow
                  icon={entry.icon} label={entry.label} active={entry.items.some((it) => it.active)}
                  sub={isOpen ? '▾' : entry.items.length} expanded={isOpen}
                  onSelect={() => setOpenGroup(isOpen ? null : entry.label)}
                />
                {isOpen && entry.items.map((it) => <MobileMenuRow key={it.label} indent {...pick(it)} icon={undefined} />)}
              </div>
            )
          })}
          {foot.length > 0 && <MenuDivider inset />}
          {foot.map((it) => <MobileMenuRow key={it.label} {...pick(it)} />)}

          <MenuDivider />
          {order && onOrder && (
            <>
              <MobileMenuLabel>{text.layout}</MobileMenuLabel>
              <MenuSegmented<StackOrder>
                label={text.layout} value={order} onChange={onOrder}
                options={[{ value: 'params', label: text.paramsFirst }, { value: 'results', label: text.resultsFirst }]}
              />
            </>
          )}
          <MobileMenuLabel>{text.appearance}</MobileMenuLabel>
          <MenuToggle icon="moon" label={text.dark} on={theme === 'dark'} onChange={onToggleTheme} />
          {language && (
            <>
              <MobileMenuLabel>{text.language}</MobileMenuLabel>
              <MenuSegmented label={text.language} value={language.value} options={language.options} onChange={language.onChange} />
            </>
          )}
          {extra && extra.length > 0 && (
            <>
              <MenuDivider />
              <MobileMenuLabel>{text.actions}</MobileMenuLabel>
              {extra.map((it) => <MobileMenuRow key={it.label} {...pick(it)} />)}
            </>
          )}
          {account && (
            <>
              <MenuDivider />
              <MobileMenuLabel>{text.account}</MobileMenuLabel>
              {account}
            </>
          )}
        </nav>
      </div>
    </div>
  )
}
