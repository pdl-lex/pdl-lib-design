import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
// Statuszeile, 32 px (Handoff §5, KONVENTIONEN §1).
//
// Links der Zustand des Werkzeugs (Datenquelle, Verbindungen mit farbigem Punkt, letzter Lauf …),
// rechts optionale Schalter (z. B. Sprachkürzel, nur wenn umschaltbar und dann klickbar) und ganz
// außen die Version. Nichts bricht um: Einträge schrumpfen nicht, außer denen mit `shrink`
// (meist der Datenpfad); die kürzen mit Auslassungspunkten und zeigen den vollen Text im Tooltip.
// Reicht auch das nicht, wird links abgeschnitten, die rechte Gruppe bleibt immer sichtbar.
import { createContext, useContext } from 'react';
const TONE = {
    ok: 'var(--lt-primary)',
    warn: 'var(--lt-warn)',
    err: 'var(--lt-err)',
    off: 'var(--lt-fg-4)',
};
/** Farbiger Punkt (6 px) für Zustände. */
export function StatusDot({ tone }) {
    return _jsx("span", { "aria-hidden": true, style: { display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: TONE[tone], flexShrink: 0 } });
}
const EndSide = createContext(false);
export function StatusItem({ tone, label, title, shrink, onClick, children }) {
    const end = useContext(EndSide);
    const style = {
        display: 'flex', alignItems: 'center', gap: 6, padding: '0 10px', height: '100%',
        whiteSpace: 'nowrap', flexShrink: shrink ? 1 : 0, minWidth: shrink ? 0 : undefined,
        [end ? 'borderLeft' : 'borderRight']: '1px solid var(--lt-line-1)',
    };
    const tip = title ?? (shrink && (typeof children === 'string' || typeof children === 'number') ? String(children) : undefined);
    const content = (_jsxs(_Fragment, { children: [tone && _jsx(StatusDot, { tone: tone }), label != null && _jsx("span", { style: { color: 'var(--lt-fg-4)', flexShrink: 0 }, children: label }), children != null && (_jsx("span", { style: shrink ? { overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 } : undefined, children: children }))] }));
    if (onClick) {
        return (_jsx("button", { type: "button", onClick: onClick, title: tip, style: {
                ...style, background: 'transparent', borderTop: 0, borderBottom: 0, [end ? 'borderRight' : 'borderLeft']: 0,
                font: 'inherit', color: 'var(--lt-fg-2)', cursor: 'pointer',
            }, children: content }));
    }
    return _jsx("div", { title: tip, style: style, children: content });
}
export function StatusBar({ version, end, children, gridArea = 'stat', height = 32, style }) {
    return (_jsxs("footer", { style: {
            gridArea, display: 'flex', alignItems: 'stretch', height, minWidth: 0, overflow: 'hidden',
            background: 'var(--lt-bg-0)', borderTop: '1px solid var(--lt-line-1)',
            fontSize: 11, fontFamily: 'var(--lt-font-mono)', color: 'var(--lt-fg-3)', ...style,
        }, children: [_jsx("div", { style: { display: 'flex', alignItems: 'stretch', flex: '1 1 0', minWidth: 0, overflow: 'hidden' }, children: children }), _jsx(EndSide.Provider, { value: true, children: _jsxs("div", { style: { display: 'flex', alignItems: 'stretch', flexShrink: 0 }, children: [end, version && (_jsxs("span", { style: {
                                display: 'flex', alignItems: 'center', padding: '0 10px', whiteSpace: 'nowrap',
                                color: 'var(--lt-fg-4)', borderLeft: '1px solid var(--lt-line-1)',
                            }, children: ["v", version] }))] }) })] }));
}
