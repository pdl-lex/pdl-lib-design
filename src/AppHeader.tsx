// Kopfzeile der Workbench-Werkzeuge, 44 px (Handoff §1, KONVENTIONEN §16).
//
// Links Logo, Marke und Pfad, rechts Befehlspalette, Ansichts-Werkzeuge des Tools, Anordnung, Zusatzknöpfe des Tools
// (z. B. Sprache), Hell/Dunkel und ganz rechts Login. Nichts bricht um. Wird es eng, kürzt der Header
// stufenweise (gemessen, nicht über feste Breakpoints, weil die Texte je Tool verschieden
// lang sind):
//   1. Platzhalter der Befehlspalette → Kurzform („Befehl“)
//   2. Marke → Kurzform („LT Tools“)
//   3. Pfad → „… / letzte Ebene“ (voller Pfad im Tooltip)
//   4. letzte Ebene mit Auslassungspunkten
//   5. Befehlspalette nur noch als Lupe (wenn das Tool viele eigene Knöpfe hat)
// Die rechte Gruppe schrumpft nie, sie bleibt immer ganz sichtbar.
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Icon, Logo } from './icons.js'
import { kc } from './platform.js'
import type { PanelSide } from './PinnablePanel.js'
import { Kbd } from './widgets.js'

export interface AppHeaderLabels {
  /** Platzhalter der Befehlspalette, voll und gekürzt. */
  palette?: string
  paletteShort?: string
  /** Gruppe und Titel der Anordnungs-Chips. */
  arrangement?: string
  left?: string
  right?: string
  bottom?: string
  /** Titel des Hell/Dunkel-Knopfs, je nach Ziel. */
  toLight?: string
  toDark?: string
}

const DEFAULT_LABELS: Required<AppHeaderLabels> = {
  palette: 'Befehl, Modul…',
  paletteShort: 'Befehl',
  arrangement: 'Anordnung',
  left: 'Parameter links',
  right: 'Parameter rechts',
  bottom: 'Parameter oben',
  toLight: 'Heller Modus',
  toDark: 'Dunkler Modus',
}

const MAX_LEVEL = 5

/** Quadratischer Knopf mit Rand für die rechte Gruppe (Hell/Dunkel, Abmelden …). */
export const squareBtn: CSSProperties = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, padding: 0,
  width: 28, height: 28, background: 'var(--lt-bg-1)', border: '1px solid var(--lt-line-1)',
  borderRadius: 'var(--lt-r-sm)', color: 'var(--lt-fg-2)', cursor: 'pointer',
}

/** Knopf mit Text für die rechte Gruppe, 28 px hoch wie die Pill (`HeaderButton`, `<Menu header>`). */
export const headerBtn: CSSProperties = {
  display: 'inline-flex', alignItems: 'center', gap: 6, height: 28, padding: '0 10px',
  background: 'var(--lt-bg-1)', border: '1px solid var(--lt-line-1)', borderRadius: 'var(--lt-r-md)',
  fontSize: 12, color: 'var(--lt-fg-2)', whiteSpace: 'nowrap', flexShrink: 0,
}

const nowrap: CSSProperties = { whiteSpace: 'nowrap', flexShrink: 0 }
const slash = <span aria-hidden style={{ ...nowrap, color: 'var(--lt-fg-4)' }}>/</span>

export function AppHeader({
  brand = 'LexoTerm Tools', brandShort = 'LT Tools', crumbs, onOpenPalette,
  tools, arrangement, onArrangement, theme, onToggleTheme, actions, end, labels, gridArea = 'head', style,
}: {
  /** Marke links neben dem Logo; bei Platzmangel `brandShort`. */
  brand?: string
  brandShort?: string
  /** Pfad nach der Marke, z. B. ['Wörterbuchkonsistenzprüfung', 'Bedeutungsnummerierung']. */
  crumbs: (string | null | undefined | false)[]
  /** Bedienelemente der Ansicht (z. B. `<Menu header label="Export">`), gleich nach der Pill. */
  tools?: ReactNode
  /** Ohne: keine Pill. */
  onOpenPalette?: () => void
  /** Ohne `onArrangement`: kein Anordnungsschalter. */
  arrangement?: PanelSide
  onArrangement?: (side: PanelSide) => void
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  /** Weitere Knöpfe des Tools (Sprache, Login …), zwischen Anordnung und Hell/Dunkel. */
  actions?: ReactNode
  /** Ganz rechts, nach Hell/Dunkel: Anmelden bzw. Benutzer und Abmelden. */
  end?: ReactNode
  labels?: AppHeaderLabels
  gridArea?: string
  style?: CSSProperties
}) {
  const l = { ...DEFAULT_LABELS, ...labels }
  const path = crumbs.filter((c): c is string => typeof c === 'string' && c !== '')
  const contentKey = [brand, l.palette, ...path].join('\u0000')

  // Stufe gilt für einen bestimmten Inhalt; ändert er sich, wird von vorn gemessen.
  const [state, setState] = useState({ key: contentKey, level: 0 })
  const level = state.key === contentKey ? state.level : 0
  const ref = useRef<HTMLElement>(null)

  // Vor dem Zeichnen: läuft der Inhalt über, eine Stufe weiter kürzen.
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || level >= MAX_LEVEL) return
    if (el.scrollWidth > el.clientWidth + 1) setState({ key: contentKey, level: level + 1 })
  })

  // Breite ändert sich: von Stufe 0 neu messen (wird breiter, darf wieder mehr stehen).
  useEffect(() => {
    const el = ref.current
    if (!el || typeof ResizeObserver === 'undefined') return
    let width = el.clientWidth
    const ro = new ResizeObserver(() => {
      if (el.clientWidth === width) return
      width = el.clientWidth
      setState({ key: contentKey, level: 0 })
    })
    ro.observe(el)
    // Webfonts laden nach dem ersten Messen und machen die Texte breiter:
    // danach von vorn messen, sonst läuft der Header trotz Kürzung über.
    const fonts = typeof document !== 'undefined' ? document.fonts : undefined
    let alive = true
    const remeasure = () => { if (alive) setState({ key: contentKey, level: 0 }) }
    fonts?.ready.then(remeasure).catch(() => undefined)
    fonts?.addEventListener('loadingdone', remeasure)
    return () => { alive = false; ro.disconnect(); fonts?.removeEventListener('loadingdone', remeasure) }
  }, [contentKey])

  const shortPalette = level >= 1
  const shortBrand = level >= 2
  const shortPath = level >= 3 && path.length > 1
  const ellipsis = level >= 4
  const iconPalette = level >= 5
  const shown = shortPath ? path.slice(-1) : path
  const dark = theme === 'dark'

  return (
    <header ref={ref} style={{
      gridArea, display: 'flex', alignItems: 'center', gap: 14, minWidth: 0, overflow: 'hidden',
      padding: '0 12px', background: 'var(--lt-bg-0)', borderBottom: '1px solid var(--lt-line-1)',
      ...style,
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 14, fontSize: 13,
        flex: ellipsis ? '1 1 0' : '0 0 auto', minWidth: 0,
      }}>
        <Logo size={18} />
        <span title={shortBrand ? brand : undefined} style={{ ...nowrap, fontWeight: 600 }}>
          {shortBrand ? brandShort : brand}
        </span>
        {shortPath && (<>
          {slash}
          <span title={path.slice(0, -1).join(' / ')} style={{ ...nowrap, color: 'var(--lt-fg-4)' }}>…</span>
        </>)}
        {shown.map((c, i) => {
          const last = i === shown.length - 1
          return (
            <span key={i} style={{ display: 'contents' }}>
              {slash}
              <span title={last && ellipsis ? c : undefined} style={{
                whiteSpace: 'nowrap', color: last ? 'var(--lt-fg-2)' : 'var(--lt-fg-3)',
                ...(last && ellipsis
                  ? { flex: '0 1 auto', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' }
                  : { flexShrink: 0 }),
              }}>{c}</span>
            </span>
          )
        })}
      </div>

      <span style={{ flex: ellipsis ? '0 0 0' : '1 0 0' }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexShrink: 0 }}>
        {onOpenPalette && (iconPalette ? (
          <button type="button" onClick={onOpenPalette} title={`${l.palette} (${kc('K')})`}
            aria-label={l.palette} style={squareBtn}>
            <Icon name="search" size={13} />
          </button>
        ) : (
          <button type="button" onClick={onOpenPalette} title={l.palette} style={{
            display: 'flex', alignItems: 'center', gap: 8, height: 28, padding: '0 10px',
            minWidth: shortPalette ? undefined : 240, background: 'var(--lt-bg-1)',
            border: '1px solid var(--lt-line-1)', borderRadius: 'var(--lt-r-md)',
            color: 'var(--lt-fg-3)', fontSize: 12, cursor: 'pointer', whiteSpace: 'nowrap',
          }}>
            <Icon name="search" size={12} />
            <span>{shortPalette ? l.paletteShort : l.palette}</span>
            <span style={{ flex: 1 }} />
            <Kbd>{kc('K')}</Kbd>
          </button>
        ))}

        {tools}

        {onArrangement && (
          <div role="group" aria-label={l.arrangement} style={{
            display: 'inline-flex', alignItems: 'center', gap: 1, padding: 2,
            border: '1px solid var(--lt-line-1)', borderRadius: 'var(--lt-r-sm)', background: 'var(--lt-bg-1)',
          }}>
            {(['left', 'right', 'bottom'] as const).map((side) => {
              const active = arrangement === side
              return (
                <button key={side} type="button" onClick={() => onArrangement(side)}
                  title={l[side]} aria-label={l[side]} aria-pressed={active} style={{
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    width: 22, height: 22, padding: 0, border: 'none', borderRadius: 3, cursor: 'pointer',
                    background: active ? 'var(--lt-bg-0)' : 'transparent',
                    color: active ? 'var(--lt-fg-1)' : 'var(--lt-fg-3)',
                    boxShadow: active ? 'var(--lt-shadow-1)' : 'none',
                  }}>
                  <Icon name={side === 'left' ? 'panelL' : side === 'right' ? 'panelR' : 'panelT'} size={12} />
                </button>
              )
            })}
          </div>
        )}

        {actions}

        {/* Symbol und Titel zeigen das Ziel: hell → Mond, dunkel → Sonne (wie in der Befehlspalette). */}
        <button type="button" onClick={onToggleTheme} title={dark ? l.toLight : l.toDark}
          aria-label={dark ? l.toLight : l.toDark} style={squareBtn}>
          <Icon name={dark ? 'sun' : 'moon'} size={13} />
        </button>

        {end}
      </div>
    </header>
  )
}

/**
 * Knopf mit Icon und kurzem Text für die rechte Gruppe des Headers, z. B. „Login“
 * oder der Benutzername. Nur Icon: ein `<button>` mit `style={squareBtn}`.
 */
export function HeaderButton({ icon, children, onClick, title }: {
  icon?: Parameters<typeof Icon>[0]['name']; children: ReactNode; onClick?: () => void; title?: string
}) {
  const inner = (<>{icon && <Icon name={icon} size={12} style={{ color: 'var(--lt-fg-3)' }} />}{children}</>)
  return onClick
    ? <button type="button" onClick={onClick} title={title} style={{ ...headerBtn, cursor: 'pointer' }}>{inner}</button>
    : <span title={title} style={headerBtn}>{inner}</span>
}
