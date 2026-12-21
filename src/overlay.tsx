// Schwebende Bausteine: Tooltip, Menü, Seitenpanel (Drawer).
//
// Tooltip und Menü liegen mit `position: fixed` über allem und werden aus der Lage des
// Auslösers berechnet. So schneidet sie kein `overflow: hidden` eines Elternelements ab
// (z. B. in Rail oder Kopfzeile). Ein Vorfahr mit `transform` würde das brechen; in den
// Gerüsten der Tools kommt keiner vor.
import {
  createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState,
  type CSSProperties, type ReactElement, type ReactNode,
} from 'react'
import { headerBtn } from './AppHeader.js'
import { GhostButton, IconButton } from './ui.js'

// ── Tooltip ─────────────────────────────────────────────────────────────────

export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right'

/**
 * Kurzer Hinweistext beim Überfahren oder Fokussieren. Das Kind muss ein Element sein,
 * das Maus- und Fokusereignisse weiterreicht (Schaltfläche, span). Der Text ersetzt kein
 * `aria-label`: Hilfstechnik liest den Tooltip nicht vor.
 */
export function Tooltip({
  label, position = 'bottom', openDelay = 300, children,
}: { label: ReactNode; position?: TooltipPosition; openDelay?: number; children: ReactElement }) {
  const anchor = useRef<HTMLSpanElement | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const [at, setAt] = useState<CSSProperties | null>(null)

  const show = () => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      const el = anchor.current?.firstElementChild ?? anchor.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const gap = 6
      setAt(
        position === 'right' ? { left: r.right + gap, top: r.top + r.height / 2, transform: 'translateY(-50%)' }
          : position === 'left' ? { left: r.left - gap, top: r.top + r.height / 2, transform: 'translate(-100%, -50%)' }
            : position === 'top' ? { left: r.left + r.width / 2, top: r.top - gap, transform: 'translate(-50%, -100%)' }
              : { left: r.left + r.width / 2, top: r.bottom + gap, transform: 'translateX(-50%)' },
      )
    }, openDelay)
  }
  const hide = () => { window.clearTimeout(timer.current); setAt(null) }
  useEffect(() => () => window.clearTimeout(timer.current), [])

  return (
    <span
      ref={anchor} style={{ display: 'contents' }}
      onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide} onClick={hide}
    >
      {children}
      {at && (
        <span role="tooltip" style={{
          position: 'fixed', zIndex: 400, pointerEvents: 'none', ...at,
          background: 'var(--lt-fg-1)', color: 'var(--lt-bg-0)', padding: '4px 8px',
          borderRadius: 'var(--lt-r-sm)', fontSize: 11.5, lineHeight: 1.3, whiteSpace: 'nowrap',
          boxShadow: 'var(--lt-shadow-pop)',
        }}>{label}</span>
      )}
    </span>
  )
}

// ── Menü ────────────────────────────────────────────────────────────────────

const MenuClose = createContext<() => void>(() => {})

/**
 * Aufklappmenü an einer Schaltfläche. Inhalt aus `MenuItem`, `MenuLabel`, `MenuDivider`.
 * Schließt bei Klick auf einen Eintrag, Klick daneben und Esc.
 */
export function Menu({
  label, width = 220, align = 'end', title, header = false, children,
}: {
  /** Beschriftung der auslösenden Schaltfläche. */
  label: ReactNode
  width?: number
  /** Bündig an der linken (`start`) oder rechten (`end`) Kante der Schaltfläche. */
  align?: 'start' | 'end'
  title?: string
  /** In der Kopfzeile: Schaltfläche in Höhe und Aussehen eines `HeaderButton`. */
  header?: boolean
  children: ReactNode
}) {
  const wrap = useRef<HTMLSpanElement | null>(null)
  const [at, setAt] = useState<CSSProperties | null>(null)
  const close = useCallback(() => setAt(null), [])

  const toggle = () => {
    if (at) { close(); return }
    const r = wrap.current?.getBoundingClientRect()
    if (!r) return
    setAt({
      top: r.bottom + 4,
      ...(align === 'end' ? { right: window.innerWidth - r.right } : { left: r.left }),
    })
  }

  useEffect(() => {
    if (!at) return
    const onDown = (e: MouseEvent) => { if (!wrap.current?.contains(e.target as Node)) close() }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); close() } }
    const onResize = () => close()
    window.addEventListener('mousedown', onDown)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [at, close])

  return (
    <span ref={wrap} style={{ display: 'inline-flex' }}>
      {header ? (
        <button type="button" onClick={toggle} title={title} aria-haspopup="menu" aria-expanded={!!at}
          style={{ ...headerBtn, cursor: 'pointer', ...(at ? { background: 'var(--lt-bg-2)' } : null) }}>
          {label}
        </button>
      ) : (
        <GhostButton onClick={toggle} title={title} active={!!at}>{label}</GhostButton>
      )}
      {at && (
        <MenuClose.Provider value={close}>
          <div role="menu" style={{
            position: 'fixed', zIndex: 300, ...at, width,
            background: 'var(--lt-bg-0)', border: '1px solid var(--lt-line-2)',
            borderRadius: 'var(--lt-r-md)', boxShadow: 'var(--lt-shadow-pop)',
            padding: 4, display: 'flex', flexDirection: 'column',
          }}>
            {children}
          </div>
        </MenuClose.Provider>
      )}
    </span>
  )
}

export function MenuItem({
  children, onClick, disabled = false, active = false, tone,
}: {
  children: ReactNode; onClick?: () => void; disabled?: boolean
  /** Gerade gewählt (fett, hervorgehoben). */
  active?: boolean
  /** `err` für zerstörende Einträge wie „Verwerfen“. */
  tone?: 'err'
}) {
  const close = useContext(MenuClose)
  const [hover, setHover] = useState(false)
  return (
    <button
      type="button" role="menuitem" disabled={disabled}
      onClick={() => { close(); onClick?.() }}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        appearance: 'none', border: 0, textAlign: 'left', font: 'inherit', fontSize: 12.5,
        padding: '6px 10px', borderRadius: 'var(--lt-r-sm)', cursor: disabled ? 'default' : 'pointer',
        background: hover && !disabled ? 'var(--lt-bg-2)' : active ? 'var(--lt-primary-soft)' : 'transparent',
        color: disabled ? 'var(--lt-fg-4)' : tone === 'err' ? 'var(--lt-err)' : 'var(--lt-fg-1)',
        fontWeight: active ? 600 : 400,
      }}
    >{children}</button>
  )
}

export function MenuLabel({ children }: { children: ReactNode }) {
  return (
    <div className="lt-eyebrow" style={{ padding: '6px 10px 2px' }}>{children}</div>
  )
}

export function MenuDivider() {
  return <div role="separator" style={{ height: 1, margin: '4px 0', background: 'var(--lt-line-1)' }} />
}

// ── Drawer ──────────────────────────────────────────────────────────────────

/**
 * Seitenpanel, das rechts über der Arbeitsfläche liegt (ohne Abdunkelung, die Seite
 * bleibt bedienbar). Esc und × schließen. Inhalt scrollt im Panel.
 */
export function Drawer({
  opened, onClose, title, width = 420, closeLabel = 'Schließen', top = 0, children,
}: {
  opened: boolean; onClose: () => void; title: ReactNode; width?: number
  closeLabel?: string
  /** Abstand nach oben, z. B. um die Kopfzeile frei zu lassen. */
  top?: number
  children: ReactNode
}) {
  const panel = useRef<HTMLElement | null>(null)
  useEffect(() => {
    if (!opened) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [opened, onClose])
  // Beim Öffnen nach oben, damit ein neuer Inhalt nicht mitten drin beginnt.
  useLayoutEffect(() => { if (opened) panel.current?.querySelector('.lt-scroll')?.scrollTo(0, 0) }, [opened])

  return (
    <aside
      ref={panel} aria-hidden={!opened} aria-label={typeof title === 'string' ? title : undefined}
      style={{
        position: 'fixed', top, right: 0, bottom: 0, width: `min(${width}px, 100vw)`, zIndex: 150,
        background: 'var(--lt-bg-0)', borderLeft: '1px solid var(--lt-line-1)',
        boxShadow: 'var(--lt-shadow-pop)', display: 'flex', flexDirection: 'column',
        transform: opened ? 'none' : 'translateX(105%)', visibility: opened ? 'visible' : 'hidden',
        transition: 'transform .18s ease, visibility .18s',
      }}
    >
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10, padding: '0 12px 0 16px', minHeight: 52,
        borderBottom: '1px solid var(--lt-line-1)', flexShrink: 0,
      }}>
        <span style={{ flex: 1, fontSize: 14, fontWeight: 600 }}>{title}</span>
        <IconButton name="x" size={28} onClick={onClose} title={closeLabel} />
      </div>
      <div className="lt-scroll" style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: '0 16px 16px' }}>
        {children}
      </div>
    </aside>
  )
}
