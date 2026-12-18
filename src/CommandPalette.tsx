// Befehlspalette, Strg+K bzw. ⌘K (Handoff §6, KONVENTIONEN §6).
//
// 580 px, mittig oben, abgedunkelter Hintergrund. Tippen filtert, ↑/↓ wählt, ↵ führt aus, Esc
// schließt; ein Klick daneben auch. Einträge gleicher Gruppe stehen zusammen, auch wenn das Tool
// sie verstreut übergibt; die Reihenfolge der Gruppen ergibt sich aus ihrem ersten Auftreten.
// Nach dem Ausführen schließt sich die Palette selbst, `run` muss das nicht tun.
//
// Das Tool liefert nur die Befehle. `workbenchCommands()` erzeugt die Einträge, die jedes
// Workbench-Tool hat (Anordnung, Anheften, Hell/Dunkel), mit einheitlichen Texten.
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Icon, type IconName } from './icons.js'
import type { PanelSide } from './PinnablePanel.js'
import { Kbd } from './widgets.js'

export interface PaletteCommand {
  /** Überschrift der Gruppe, z. B. „Module“, „Aktionen“, „Ansicht“. */
  group: string
  label: string
  /** Name aus `ICONS` oder direkt ein Lucide-Icon. */
  icon?: IconName | LucideIcon
  /** Rechts als Tastenkürzel-Badge, z. B. `kc('↵')`, eine Zahl oder „✓“ für den aktuellen Zustand. */
  hint?: ReactNode
  /** Zusätzliche Suchbegriffe, die nicht angezeigt werden. */
  keywords?: string
  run: () => void
}

export interface CommandPaletteLabels {
  /** Platzhalter im Suchfeld. */
  placeholder?: string
  /** Text bei leerem Ergebnis; `{q}` wird durch die Eingabe ersetzt. */
  empty?: string
  /** Name des Dialogs für Screenreader. */
  dialog?: string
  /** Fußzeile: Legende der Tasten. */
  navigate?: string
  execute?: string
}

const DEFAULT_LABELS: Required<CommandPaletteLabels> = {
  placeholder: 'Befehl, Modul…',
  empty: 'Keine Treffer für „{q}“',
  dialog: 'Befehle',
  navigate: 'Navigation',
  execute: 'Ausführen',
}

export function CommandPalette({ commands, onClose, labels }: {
  commands: PaletteCommand[]
  onClose: () => void
  labels?: CommandPaletteLabels
}) {
  const L = { ...DEFAULT_LABELS, ...labels }
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => { inputRef.current?.focus() }, [])

  // Gefiltert und nach Gruppen geordnet; `flat` ist die Reihenfolge für die Tastatur.
  const { groups, flat } = useMemo(() => {
    const q = query.trim().toLowerCase()
    const hits = q
      ? commands.filter((c) => `${c.label} ${c.group} ${c.keywords ?? ''}`.toLowerCase().includes(q))
      : commands
    const byName = new Map<string, PaletteCommand[]>()
    for (const c of hits) {
      const list = byName.get(c.group)
      if (list) list.push(c)
      else byName.set(c.group, [c])
    }
    const groups = [...byName.entries()]
    return { groups, flat: groups.flatMap(([, items]) => items) }
  }, [commands, query])

  const current = Math.min(active, Math.max(flat.length - 1, 0))

  // Bei Tastaturnavigation den markierten Eintrag in Sicht halten.
  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [current, query])

  const run = (c?: PaletteCommand) => {
    if (!c) return
    onClose()
    c.run()
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(Math.min(current + 1, flat.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(Math.max(current - 1, 0)) }
    else if (e.key === 'Home') { e.preventDefault(); setActive(0) }
    else if (e.key === 'End') { e.preventDefault(); setActive(flat.length - 1) }
    else if (e.key === 'Enter') { e.preventDefault(); run(flat[current]) }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onClose() }
  }

  let index = -1
  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, zIndex: 300, background: 'rgba(8, 12, 10, 0.42)', backdropFilter: 'blur(1.5px)',
      display: 'flex', justifyContent: 'center', alignItems: 'flex-start', paddingTop: '10vh',
    }}>
      <div role="dialog" aria-modal="true" aria-label={L.dialog} onClick={(e) => e.stopPropagation()} style={{
        width: 580, maxWidth: '92vw', background: 'var(--lt-bg-0)', border: '1px solid var(--lt-line-2)',
        borderRadius: 'var(--lt-r-md)', boxShadow: 'var(--lt-shadow-pop)', overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderBottom: '1px solid var(--lt-line-1)' }}>
          <Icon name="search" size={15} style={{ color: 'var(--lt-fg-3)', flexShrink: 0 }} />
          <input
            ref={inputRef} value={query} placeholder={L.placeholder}
            onChange={(e) => { setQuery(e.target.value); setActive(0) }}
            onKeyDown={onKeyDown}
            role="combobox" aria-expanded="true" aria-controls="lt-palette-list"
            aria-activedescendant={flat.length ? `lt-palette-${current}` : undefined}
            style={{
              flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent',
              fontFamily: 'var(--lt-font-sans)', fontSize: 14, color: 'var(--lt-fg-1)',
            }}
          />
          <Kbd>Esc</Kbd>
        </div>

        <div ref={listRef} id="lt-palette-list" role="listbox"
          style={{ maxHeight: 'min(360px, 60vh)', overflowY: 'auto', padding: '6px 0' }}>
          {flat.length === 0 && (
            <div style={{ padding: '22px 16px', textAlign: 'center', color: 'var(--lt-fg-3)', fontSize: 13 }}>
              {L.empty.replace('{q}', query.trim())}
            </div>
          )}
          {groups.map(([name, items]) => (
            <div key={name} role="group" aria-label={name}>
              <div style={{
                padding: '8px 16px 4px', fontSize: 10.5, fontWeight: 600, letterSpacing: '0.06em',
                textTransform: 'uppercase', color: 'var(--lt-fg-4)', fontFamily: 'var(--lt-font-mono)',
              }}>{name}</div>
              {items.map((c) => {
                const i = ++index
                const on = i === current
                return (
                  <div
                    key={`${i}-${c.label}`} id={`lt-palette-${i}`} role="option" aria-selected={on} data-active={on}
                    onMouseMove={() => { if (!on) setActive(i) }} onClick={() => run(c)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 11, margin: '0 6px', padding: '8px 10px',
                      borderRadius: 'var(--lt-r-sm)', background: on ? 'var(--lt-bg-2)' : 'transparent',
                      color: 'var(--lt-fg-1)', fontSize: 13, cursor: 'pointer',
                    }}
                  >
                    {c.icon
                      ? <Icon {...(typeof c.icon === 'string' ? { name: c.icon } : { icon: c.icon })} size={14}
                          style={{ color: 'var(--lt-fg-3)', flexShrink: 0 }} />
                      : <span style={{ width: 14, flexShrink: 0 }} />}
                    <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {c.label}
                    </span>
                    {c.hint != null && c.hint !== '' ? <Kbd>{c.hint}</Kbd> : on && <Kbd>↵</Kbd>}
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        <div style={{
          display: 'flex', alignItems: 'center', gap: 14, padding: '8px 14px', borderTop: '1px solid var(--lt-line-1)',
          fontSize: 11, color: 'var(--lt-fg-4)', fontFamily: 'var(--lt-font-mono)', whiteSpace: 'nowrap', overflow: 'hidden',
        }}>
          <span><Kbd>↑</Kbd> <Kbd>↓</Kbd> {L.navigate}</span>
          <span><Kbd>↵</Kbd> {L.execute}</span>
        </div>
      </div>
    </div>
  )
}

/** Öffnet bzw. schließt die Palette mit Strg+K (macOS: ⌘K), auch aus Eingabefeldern heraus. */
export function usePaletteHotkey(toggle: () => void, enabled = true) {
  const ref = useRef(toggle)
  useEffect(() => { ref.current = toggle })
  useEffect(() => {
    if (!enabled) return
    const onKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        ref.current()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [enabled])
}

export interface WorkbenchCommandLabels {
  group?: string
  left?: string
  right?: string
  bottom?: string
  pinRail?: string
  unpinRail?: string
  pinPane?: string
  unpinPane?: string
  toLight?: string
  toDark?: string
}

const WB_LABELS: Required<WorkbenchCommandLabels> = {
  group: 'Ansicht',
  left: 'Parameter links',
  right: 'Parameter rechts',
  bottom: 'Parameter oben',
  pinRail: 'Navigation anheften',
  unpinRail: 'Navigation lösen',
  pinPane: 'Parameter anheften',
  unpinPane: 'Parameter lösen',
  toLight: 'Heller Modus',
  toDark: 'Dunkler Modus',
}

/**
 * Die Befehle, die jedes Workbench-Tool hat: Anordnung (die aktuelle mit ✓), Navigation und
 * Parameter-Spalte anheften/lösen, Hell/Dunkel. Was fehlt (z. B. keine Parameter-Spalte), wird
 * weggelassen. Texte wie im `AppHeader`; für andere Sprachen `labels` übergeben.
 */
export function workbenchCommands(o: {
  arrangement?: PanelSide
  onArrangement?: (side: PanelSide) => void
  railPinned?: boolean
  onToggleRail?: () => void
  panePinned?: boolean
  onTogglePane?: () => void
  theme?: 'light' | 'dark'
  onToggleTheme?: () => void
  labels?: WorkbenchCommandLabels
}): PaletteCommand[] {
  const L = { ...WB_LABELS, ...o.labels }
  const group = L.group
  const list: PaletteCommand[] = []
  const setSide = o.onArrangement
  if (setSide) {
    const sides: [PanelSide, string, IconName][] = [['left', L.left, 'panelL'], ['right', L.right, 'panelR'], ['bottom', L.bottom, 'panelT']]
    for (const [side, label, icon] of sides) {
      list.push({ group, label, icon, hint: o.arrangement === side ? '✓' : undefined, run: () => setSide(side) })
    }
  }
  if (o.onToggleRail) {
    list.push({ group, label: o.railPinned ? L.unpinRail : L.pinRail, icon: 'pin', run: o.onToggleRail })
  }
  if (o.onTogglePane) {
    list.push({ group, label: o.panePinned ? L.unpinPane : L.pinPane, icon: 'pin', run: o.onTogglePane })
  }
  if (o.onToggleTheme) {
    const dark = o.theme === 'dark'
    list.push({ group, label: dark ? L.toLight : L.toDark, icon: dark ? 'sun' : 'moon', run: o.onToggleTheme })
  }
  return list
}
