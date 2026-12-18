// Statuszeile, 32 px (Handoff §5, KONVENTIONEN §1).
//
// Links der Zustand des Werkzeugs (Datenquelle, Verbindungen mit farbigem Punkt, letzter Lauf …),
// rechts optionale Schalter (z. B. Sprachkürzel, nur wenn umschaltbar und dann klickbar) und ganz
// außen die Version. Nichts bricht um: Einträge schrumpfen nicht, außer denen mit `shrink`
// (meist der Datenpfad); die kürzen mit Auslassungspunkten und zeigen den vollen Text im Tooltip.
// Reicht auch das nicht, wird links abgeschnitten, die rechte Gruppe bleibt immer sichtbar.
import { createContext, useContext, type CSSProperties, type ReactNode } from 'react'

export type StatusTone = 'ok' | 'warn' | 'err' | 'off'

const TONE: Record<StatusTone, string> = {
  ok: 'var(--lt-primary)',
  warn: 'var(--lt-warn)',
  err: 'var(--lt-err)',
  off: 'var(--lt-fg-4)',
}

/** Farbiger Punkt (6 px) für Zustände. */
export function StatusDot({ tone }: { tone: StatusTone }) {
  return <span aria-hidden style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: TONE[tone], flexShrink: 0 }} />
}

const EndSide = createContext(false)

export function StatusItem({ tone, label, title, shrink, onClick, children }: {
  /** Punkt vor dem Eintrag. */
  tone?: StatusTone
  /** Schlüssel, gedämpft vor dem Wert, z. B. „Daten:“. */
  label?: ReactNode
  /** Tooltip; bei `shrink` und reinem Text ist der Wert selbst der Tooltip. */
  title?: string
  /** Darf mit Auslassungspunkten kürzen, wenn der Platz nicht reicht. */
  shrink?: boolean
  /** Macht den Eintrag zum Knopf (z. B. Sprachkürzel). */
  onClick?: () => void
  children?: ReactNode
}) {
  const end = useContext(EndSide)
  const style: CSSProperties = {
    display: 'flex', alignItems: 'center', gap: 6, padding: '0 10px', height: '100%',
    whiteSpace: 'nowrap', flexShrink: shrink ? 1 : 0, minWidth: shrink ? 0 : undefined,
    [end ? 'borderLeft' : 'borderRight']: '1px solid var(--lt-line-1)',
  }
  const tip = title ?? (shrink && (typeof children === 'string' || typeof children === 'number') ? String(children) : undefined)
  const content = (
    <>
      {tone && <StatusDot tone={tone} />}
      {label != null && <span style={{ color: 'var(--lt-fg-4)', flexShrink: 0 }}>{label}</span>}
      {children != null && (
        <span style={shrink ? { overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 } : undefined}>{children}</span>
      )}
    </>
  )
  if (onClick) {
    return (
      <button type="button" onClick={onClick} title={tip} style={{
        ...style, background: 'transparent', borderTop: 0, borderBottom: 0, [end ? 'borderRight' : 'borderLeft']: 0,
        font: 'inherit', color: 'var(--lt-fg-2)', cursor: 'pointer',
      }}>{content}</button>
    )
  }
  return <div title={tip} style={style}>{content}</div>
}

export function StatusBar({ version, end, children, gridArea = 'stat', height = 32, style }: {
  /** Ohne führendes „v“, meist `__APP_VERSION__`. */
  version?: string
  /** Rechte Gruppe vor der Version, z. B. das Sprachkürzel. */
  end?: ReactNode
  /** Linke Gruppe: `StatusItem`s. */
  children?: ReactNode
  gridArea?: string
  height?: number
  style?: CSSProperties
}) {
  return (
    <footer style={{
      gridArea, display: 'flex', alignItems: 'stretch', height, minWidth: 0, overflow: 'hidden',
      background: 'var(--lt-bg-0)', borderTop: '1px solid var(--lt-line-1)',
      fontSize: 11, fontFamily: 'var(--lt-font-mono)', color: 'var(--lt-fg-3)', ...style,
    }}>
      <div style={{ display: 'flex', alignItems: 'stretch', flex: '1 1 0', minWidth: 0, overflow: 'hidden' }}>{children}</div>
      <EndSide.Provider value>
        <div style={{ display: 'flex', alignItems: 'stretch', flexShrink: 0 }}>
          {end}
          {version && (
            <span style={{
              display: 'flex', alignItems: 'center', padding: '0 10px', whiteSpace: 'nowrap',
              color: 'var(--lt-fg-4)', borderLeft: '1px solid var(--lt-line-1)',
            }}>v{version}</span>
          )}
        </div>
      </EndSide.Provider>
    </footer>
  )
}
