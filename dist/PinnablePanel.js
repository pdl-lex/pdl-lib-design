import { jsx as _jsx } from "react/jsx-runtime";
// Anheftbare Spalte für Rail und Parameter-Spalte (KONVENTIONEN.md §13).
//
// Angepinnt füllt das Panel seine Rasterzelle. Gelöst nimmt es nur `collapsedSize` ein und
// klappt beim Überfahren mit der Maus oder beim Antippen als Overlay auf (`size` breit bzw. hoch);
// ein Druck außerhalb schließt es wieder, denn auf Touch-Geräten gibt es kein Verlassen. Den Inhalt
// bestimmt das Tool: `children(expanded)` bekommt mit, ob gerade aufgeklappt ist.
// Die Spaltenbreite im Grid setzt das Tool selbst: `pinned ? size : collapsedSize`.
import { useCallback, useEffect, useRef, useState } from 'react';
/** Gemerkter Pin-Zustand (localStorage), Standard: angepinnt. Schlüssel mit Tool-Präfix, z. B. `dictgraph.panePinned` (KONVENTIONEN §7). */
export function usePinned(key, initial = true) {
    const [pinned, setPinned] = useState(() => {
        try {
            const v = localStorage.getItem(key);
            return v === null ? initial : v === '1';
        }
        catch {
            return initial;
        }
    });
    useEffect(() => {
        try {
            localStorage.setItem(key, pinned ? '1' : '0');
        }
        catch { /* privates Fenster */ }
    }, [key, pinned]);
    const toggle = useCallback(() => setPinned((v) => !v), []);
    return [pinned, toggle, setPinned];
}
export function PinnablePanel({ pinned, side = 'left', size, collapsedSize = 56, gridArea, as = 'aside', collapsedLabel, style, innerStyle, className, 'aria-label': ariaLabel, children, }) {
    const [open, setOpen] = useState(false);
    const timer = useRef(undefined);
    const pressedInside = useRef(false);
    const expanded = pinned || open;
    const overlay = expanded && !pinned;
    const vertical = side === 'bottom';
    // Kurze Verzögerung beim Öffnen, damit ein Mausweg über die Leiste nichts aufklappt.
    const enter = () => { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setOpen(true), 120); };
    const show = () => { window.clearTimeout(timer.current); setOpen(true); };
    const leave = () => { window.clearTimeout(timer.current); setOpen(false); };
    useEffect(() => () => window.clearTimeout(timer.current), []);
    useEffect(() => { if (pinned)
        setOpen(false); }, [pinned]);
    // Druck außerhalb schließt. Ob er innen lag, meldet `onPointerDownCapture`: Das zählt auch
    // Menüs und Dialoge mit, die ein Portal außerhalb des Panels zeichnet.
    useEffect(() => {
        if (!overlay)
            return;
        const onDown = () => {
            if (!pressedInside.current)
                setOpen(false);
            pressedInside.current = false;
        };
        document.addEventListener('pointerdown', onDown);
        return () => document.removeEventListener('pointerdown', onDown);
    }, [overlay]);
    const border = '1px solid var(--lt-line-1)';
    const edge = side === 'left' ? { borderRight: border }
        : side === 'right' ? { borderLeft: border } : { borderBottom: border };
    const extent = pinned ? '100%' : overlay ? size : collapsedSize;
    const Tag = as;
    return (_jsx(Tag, { className: className, "aria-label": ariaLabel, onPointerEnter: pinned ? undefined : (e) => { if (e.pointerType === 'mouse')
            enter(); }, onPointerLeave: pinned ? undefined : (e) => { if (e.pointerType === 'mouse')
            leave(); }, onPointerDownCapture: overlay ? () => { pressedInside.current = true; } : undefined, 
        // Echte Schaltflächen und Verweise der Icon-Leiste führen aus, was sie sollen, ohne aufzuklappen.
        onClick: expanded ? undefined : (e) => {
            if (!(e.target instanceof Element && e.target.closest('button, a')))
                show();
        }, style: { gridArea, position: 'relative', minWidth: 0, minHeight: 0, ...edge, ...style }, children: _jsx("div", { style: {
                position: overlay ? 'absolute' : 'relative',
                top: 0, zIndex: overlay ? 60 : undefined,
                ...(side === 'right' ? { right: 0 } : { left: 0 }),
                ...(vertical ? { width: '100%', height: extent } : { width: extent, height: '100%' }),
                boxShadow: overlay ? 'var(--lt-shadow-pop)' : undefined,
                ...(overlay ? edge : {}),
                background: 'inherit',
                display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'hidden',
                transition: vertical ? 'height .18s ease' : 'width .18s ease',
                ...innerStyle,
            }, children: !expanded && collapsedLabel != null
                ? _jsx(CollapsedStrip, { label: collapsedLabel, vertical: !vertical })
                : children(expanded) }) }));
}
function CollapsedStrip({ label, vertical }) {
    return (_jsx("div", { className: "lt-eyebrow", style: {
            flex: 1, display: 'flex', alignItems: 'center', justifyContent: vertical ? 'flex-start' : 'center',
            padding: vertical ? '14px 0' : '0 14px', gap: 8, userSelect: 'none', cursor: 'default',
            ...(vertical ? { writingMode: 'vertical-rl', alignSelf: 'center' } : {}),
        }, children: label }));
}
