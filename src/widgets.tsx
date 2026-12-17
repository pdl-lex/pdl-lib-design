// Mini-Charts und kleine Steuerelemente aus dem Design-Handoff (README „Mini-Charts“).
//
// Die Sparkbars sind kein Schmuck: Mit `interactive` und `onSelect` setzt ein Klick auf
// einen Balken einen Filter. Deshalb tragen sie Trefferflächen und einen Tooltip.
import { useState, type CSSProperties, type ReactNode } from 'react'

export interface SparkDatum { name: string; count: number; pct?: number }

export function Sparkbars({
  data, max, color = 'var(--lt-primary)', width = 120, height = 28, gap = 2,
  interactive = false, activeIndex = null, onSelect, formatCount,
}: {
  data: SparkDatum[]; max?: number; color?: string; width?: number; height?: number
  gap?: number; interactive?: boolean; activeIndex?: number | null
  onSelect?: (index: number) => void
  /** Zahlformat im Tooltip, z. B. mit Tausenderpunkten. */
  formatCount?: (value: number) => string
}) {
  const [hover, setHover] = useState<number | null>(null)
  if (data.length === 0) {
    return <div style={{ width, height, opacity: 0.4, fontSize: 10.5, color: 'var(--lt-fg-3)' }}>—</div>
  }
  const top = max ?? Math.max(...data.map((d) => d.count), 1)
  const barWidth = (width - gap * (data.length - 1)) / data.length
  const total = data.reduce((sum, d) => sum + d.count, 0)

  return (
    <div style={{ position: 'relative', display: 'inline-block', lineHeight: 0 }}>
      <svg width={width} height={height} style={{ display: 'block', overflow: 'visible' }}>
        {data.map((d, i) => {
          const h = Math.max(2, (d.count / top) * height)
          const isActive = activeIndex === i
          const isHover = hover === i
          const faded = (activeIndex != null && !isActive) || (hover != null && !isHover)
          return (
            <rect
              key={`bar-${d.name}-${i}`} x={i * (barWidth + gap)} y={height - h}
              width={barWidth} height={h} fill={color} rx={1}
              opacity={faded ? 0.26 : isActive || isHover ? 1 : 0.85}
              style={{ transition: 'opacity .1s' }}
            />
          )
        })}
        {interactive && data.map((d, i) => (
          <rect
            key={`hit-${d.name}-${i}`} x={i * (barWidth + gap)} y={0}
            width={barWidth} height={height} fill="transparent"
            style={{ cursor: onSelect ? 'pointer' : 'default' }}
            onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
            onClick={onSelect ? () => onSelect(i) : undefined}
          />
        ))}
      </svg>
      {interactive && hover != null && (
        <SparkTip
          d={data[hover]} total={total} formatCount={formatCount}
          x={hover * (barWidth + gap) + barWidth / 2}
        />
      )}
    </div>
  )
}

function SparkTip({
  d, total, x, formatCount,
}: { d: SparkDatum; total: number; x: number; formatCount?: (v: number) => string }) {
  const pct = d.pct != null ? d.pct : Math.round((d.count / Math.max(total, 1)) * 100)
  const n = formatCount ?? ((v: number) => String(v))
  return (
    <div style={{
      position: 'absolute', left: x, bottom: 'calc(100% + 6px)', transform: 'translateX(-50%)',
      background: 'var(--lt-fg-1)', color: 'var(--lt-bg-0)', padding: '4px 8px',
      borderRadius: 'var(--lt-r-sm)', fontSize: 11, whiteSpace: 'nowrap', pointerEvents: 'none',
      boxShadow: 'var(--lt-shadow-pop)', zIndex: 50, lineHeight: 1.3,
    }}>
      <span style={{ fontWeight: 600 }}>{d.name}</span>
      <span style={{ opacity: 0.7 }}> · {n(d.count)} · {pct}%</span>
    </div>
  )
}

/** Waagrechter Balken, z. B. für Fortschritt oder Anteile. Ein Wert über 0 bleibt sichtbar. */
export function HBar({
  value, max, color = 'var(--lt-primary)', track = 'var(--lt-bg-2)', height = 4, radius = 2,
}: { value: number; max: number; color?: string; track?: string; height?: number; radius?: number }) {
  const ratio = (value / Math.max(max, 1)) * 100
  const width = value <= 0 ? 0 : Math.min(100, Math.max(2, ratio))
  return (
    <div style={{ height, background: track, borderRadius: radius, overflow: 'hidden', width: '100%' }}>
      <div style={{ width: `${width}%`, height: '100%', background: color, borderRadius: radius }} />
    </div>
  )
}

/** Zeichenweiser Diff: zeigt b, gegenüber a geänderte Zeichen hervorgehoben. */
export function Diff({ a, b }: { a: string; b: string }) {
  const out: ReactNode[] = []
  const len = Math.max(a.length, b.length)
  for (let i = 0; i < len; i++) {
    const ch = b[i] || ''
    const same = a[i] === b[i]
    out.push(
      <span key={i} style={{
        background: same ? 'transparent' : 'var(--lt-primary-soft)',
        color: same ? 'inherit' : 'var(--lt-primary)',
        borderRadius: 2, padding: same ? 0 : '0 1px',
      }}>{ch}</span>,
    )
  }
  return <span style={{ fontFamily: 'var(--lt-font-mono)' }}>{out}</span>
}

export type SegmentedOption<T extends string | number> = T | { value: T; label: ReactNode; title?: string }

/**
 * Umschalter mit wenigen Optionen. Optionen als Werte (Zeichenkette oder Zahl) oder als
 * `{ value, label, title }`; `title` erscheint als Tooltip.
 */
export function Segmented<T extends string | number>({
  options, value, onChange, full = false,
}: {
  options: readonly SegmentedOption<T>[]
  value: T
  onChange?: (value: T) => void
  /** Ganze Breite, Optionen gleich breit. */
  full?: boolean
}) {
  return (
    <div role="radiogroup" style={{
      display: full ? 'flex' : 'inline-flex', padding: 2, gap: 2,
      background: 'var(--lt-bg-2)', border: '1px solid var(--lt-line-1)',
      borderRadius: 'var(--lt-r-sm)',
    }}>
      {options.map((option) => {
        const v = typeof option === 'object' ? option.value : option
        const label = typeof option === 'object' ? option.label : option
        const title = typeof option === 'object' ? option.title : undefined
        const active = v === value
        return (
          <button
            key={String(v)} type="button" role="radio" aria-checked={active} title={title}
            onClick={onChange ? () => onChange(v) : undefined}
            style={{
              appearance: 'none', border: 'none', cursor: onChange ? 'pointer' : 'default',
              font: 'inherit', fontSize: 12, fontWeight: active ? 600 : 500, padding: '3px 12px',
              borderRadius: 'calc(var(--lt-r-sm) - 2px)', flex: full ? 1 : undefined,
              background: active ? 'var(--lt-bg-0)' : 'transparent',
              color: active ? 'var(--lt-fg-1)' : 'var(--lt-fg-3)',
              boxShadow: active ? 'var(--lt-shadow-1)' : 'none',
              whiteSpace: 'nowrap',
            }}
          >{label}</button>
        )
      })}
    </div>
  )
}

const kbdStyle: CSSProperties = {
  fontFamily: 'var(--lt-font-mono)', fontSize: 11, padding: '1px 6px',
  border: '1px solid var(--lt-line-2)', borderBottomWidth: 2, borderRadius: 'var(--lt-r-xs)',
  color: 'var(--lt-fg-2)', background: 'var(--lt-bg-0)', whiteSpace: 'nowrap',
}

/** Tastenkürzel-Badge; Beschriftung passend zum System mit `kc()`. */
export function Kbd({ children }: { children: ReactNode }) {
  return <span style={kbdStyle}>{children}</span>
}

/** Gestapelter Balken aus Abschnitten (Werte in Prozent der ganzen Breite). */
export function Progress({
  sections, height = 4, radius = 2, track = 'var(--lt-bg-2)', style,
}: {
  sections: { value: number; color: string; label?: string }[]
  height?: number; radius?: number; track?: string; style?: CSSProperties
}) {
  return (
    <div style={{
      display: 'flex', height, background: track, borderRadius: radius, overflow: 'hidden',
      width: '100%', ...style,
    }}>
      {sections.map((s, i) => (
        <div
          key={i} title={s.label}
          style={{ width: `${Math.min(100, Math.max(0, s.value))}%`, background: s.color, height: '100%' }}
        />
      ))}
    </div>
  )
}
