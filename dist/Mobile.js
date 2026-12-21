import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
// Mobil-Ansicht (KONVENTIONEN.md §20): unter 640 px wird die Workbench zu einer gestapelten,
// scrollbaren Spalte. Kopfzeile (Menü, Pfad, Hauptaktion) → Parameter → Ergebnis → Statuszeile;
// Navigation, Stapelfolge, Hell/Dunkel, Sprache und Konto stehen im Menü, das von links einfährt.
// Das Tool liefert nur die Inhalte, das Gerüst ist in allen Werkzeugen dasselbe.
import { useCallback, useEffect, useState } from 'react';
import { Icon, Logo } from './icons.js';
import { StatusBar } from './StatusBar.js';
/** Gemerkte Stapelfolge (localStorage), Schlüssel mit Tool-Präfix, z. B. `dictgraph.mobileOrder`. */
export function useStackOrder(key, initial = 'params') {
    const [order, setOrder] = useState(() => {
        try {
            const v = localStorage.getItem(key);
            return v === 'params' || v === 'results' ? v : initial;
        }
        catch {
            return initial;
        }
    });
    const set = useCallback((next) => {
        setOrder(next);
        try {
            localStorage.setItem(key, next);
        }
        catch { /* privates Fenster */ }
    }, [key]);
    return [order, set];
}
const LABELS = {
    openMenu: 'Menü öffnen', close: 'Schließen', navigation: 'Navigation',
    layout: 'Anordnung', paramsFirst: 'Parameter oben', resultsFirst: 'Ergebnisse oben',
    appearance: 'Darstellung', dark: 'Dunkler Modus', language: 'Sprache', actions: 'Aktionen', account: 'Konto',
};
function AnyIcon({ icon, size, style }) {
    return typeof icon === 'string' ? _jsx(Icon, { name: icon, size: size, style: style }) : _jsx(Icon, { icon: icon, size: size, style: style });
}
// ── Menü-Bausteine ──────────────────────────────────────────────────────────
export function MobileMenuLabel({ children }) {
    return _jsx("div", { className: "lt-eyebrow", style: { padding: '12px 18px 6px', fontSize: 10.5 }, children: children });
}
/** Zeile im Menü, 46 px hoch. Ohne `onSelect` nur Anzeige (z. B. der Benutzername). */
export function MobileMenuRow({ icon, label, active, disabled, sub, href, onSelect, indent, expanded }) {
    const style = {
        width: '100%', minHeight: 46, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 12,
        padding: indent ? '8px 18px 8px 46px' : '8px 18px', textAlign: 'left', textDecoration: 'none',
        background: active ? 'var(--lt-primary-soft)' : 'transparent', border: 'none',
        borderLeft: `3px solid ${active ? 'var(--lt-primary)' : 'transparent'}`,
        color: disabled ? 'var(--lt-fg-4)' : active ? 'var(--lt-primary)' : 'var(--lt-fg-1)',
        fontFamily: 'inherit', fontWeight: active ? 600 : 400, cursor: onSelect && !disabled ? 'pointer' : 'default',
    };
    const content = (_jsxs(_Fragment, { children: [icon && _jsx(AnyIcon, { icon: icon, size: 17, style: { color: active ? 'var(--lt-primary)' : 'var(--lt-fg-3)' } }), _jsx("span", { style: { flex: 1, minWidth: 0, fontSize: 14.5 }, children: label }), sub != null && _jsx("span", { style: { fontSize: 11, fontFamily: 'var(--lt-font-mono)', color: 'var(--lt-fg-4)' }, children: sub })] }));
    if (!onSelect)
        return _jsx("div", { style: style, children: content });
    if (href && !disabled) {
        const follow = (event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
                return;
            event.preventDefault();
            onSelect();
        };
        return _jsx("a", { href: href, onClick: follow, "aria-current": active ? 'page' : undefined, style: style, children: content });
    }
    return (_jsx("button", { type: "button", onClick: onSelect, disabled: disabled, style: style, "aria-expanded": expanded, "aria-current": active && expanded === undefined ? 'page' : undefined, children: content }));
}
function MenuToggle({ label, on, onChange, icon }) {
    return (_jsxs("button", { type: "button", role: "switch", "aria-checked": on, onClick: onChange, style: {
            width: '100%', minHeight: 46, display: 'flex', alignItems: 'center', gap: 12,
            padding: '8px 18px', background: 'transparent', border: 'none', fontFamily: 'inherit',
            borderLeft: '3px solid transparent', color: 'var(--lt-fg-1)', cursor: 'pointer', textAlign: 'left',
        }, children: [_jsx(Icon, { name: icon, size: 17, style: { color: 'var(--lt-fg-3)' } }), _jsx("span", { style: { flex: 1, fontSize: 14.5 }, children: label }), _jsx("span", { style: {
                    width: 40, height: 24, borderRadius: 12, position: 'relative', flexShrink: 0,
                    background: on ? 'var(--lt-primary)' : 'var(--lt-line-2)', transition: 'background .15s',
                }, children: _jsx("span", { style: {
                        position: 'absolute', top: 2, left: on ? 18 : 2, width: 20, height: 20, borderRadius: 10,
                        background: 'white', boxShadow: '0 1px 3px rgba(0,0,0,0.25)', transition: 'left .15s',
                    } }) })] }));
}
function MenuSegmented({ label, options, value, onChange }) {
    return (_jsx("div", { role: "radiogroup", "aria-label": label, style: {
            display: 'flex', gap: 4, padding: 3, margin: '2px 18px 8px',
            background: 'var(--lt-bg-2)', border: '1px solid var(--lt-line-1)', borderRadius: 'var(--lt-r-md)',
        }, children: options.map((opt) => {
            const active = opt.value === value;
            return (_jsx("button", { type: "button", role: "radio", "aria-checked": active, onClick: () => onChange(opt.value), style: {
                    flex: 1, height: 36, border: 'none', cursor: 'pointer', fontSize: 12.5, fontFamily: 'inherit',
                    fontWeight: active ? 600 : 500, borderRadius: 'var(--lt-r-sm)',
                    background: active ? 'var(--lt-bg-0)' : 'transparent',
                    color: active ? 'var(--lt-fg-1)' : 'var(--lt-fg-3)',
                    boxShadow: active ? 'var(--lt-shadow-1)' : 'none',
                }, children: opt.label }, opt.value));
        }) }));
}
const MenuDivider = ({ inset }) => (_jsx("div", { style: { height: 1, background: 'var(--lt-line-1)', margin: inset ? '6px 18px' : '10px 0' } }));
/** Hauptaktion in der Kopfzeile (Prüfen, Vorhersagen …), je Ansicht höchstens eine. */
export function MobileAction({ icon = 'play', disabled, busy, onClick, children }) {
    return (_jsxs("button", { type: "button", onClick: onClick, disabled: disabled || busy, style: {
            display: 'inline-flex', alignItems: 'center', gap: 6, height: 36, padding: '0 14px', marginRight: 4,
            background: 'var(--lt-primary)', color: 'var(--lt-on-primary)', border: 'none',
            borderRadius: 'var(--lt-r-md)', fontSize: 13, fontWeight: 600, fontFamily: 'inherit', whiteSpace: 'nowrap',
            cursor: disabled || busy ? 'default' : 'pointer', opacity: disabled || busy ? 0.6 : 1, flexShrink: 0,
        }, children: [_jsx(Icon, { name: icon, size: 12 }), " ", children] }));
}
/** Parameter-Bereich: derselbe Modulkopf wie am Desktop, darunter die Karten, optional die Aktionszeile. */
export function MobileParams({ eyebrow, title, tag, description, footer, bare, children }) {
    return (_jsxs("section", { style: { background: 'var(--lt-bg-2)', borderBottom: '1px solid var(--lt-line-1)' }, children: [_jsxs("div", { style: { padding: '13px 16px 12px', borderBottom: '1px solid var(--lt-line-1)' }, children: [eyebrow && _jsx("div", { className: "lt-eyebrow", style: { marginBottom: 3, fontSize: 10 }, children: eyebrow }), _jsxs("div", { style: { display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }, children: [_jsx("h2", { style: { margin: 0, fontSize: 19, fontWeight: 600 }, children: title }), tag && _jsx("span", { style: { fontSize: 11.5, color: 'var(--lt-fg-3)', fontFamily: 'var(--lt-font-mono)' }, children: tag })] }), description && _jsx("div", { style: { marginTop: 5, fontSize: 12, color: 'var(--lt-fg-3)', lineHeight: 1.45 }, children: description })] }), bare ? children : children != null && (_jsx("div", { style: { padding: 12, display: 'flex', flexDirection: 'column', gap: 10 }, children: children })), footer && (_jsx("div", { style: {
                    padding: '10px 12px', display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center',
                    borderTop: '1px solid var(--lt-line-1)',
                }, children: footer }))] }));
}
/**
 * Feste Höhe für Flächen, die sich ihren Platz sonst vom Raster holen (Diagramm, Graph, 3D, AG Grid).
 * Bleibt unter der Bildschirmhöhe, damit man daneben und darunter weiterscrollen kann.
 */
export function MobileFill({ height = '68dvh', style, children }) {
    return (_jsx("div", { style: {
            position: 'relative', height, minHeight: 280, display: 'flex', flexDirection: 'column',
            minWidth: 0, overflow: 'hidden', ...style,
        }, children: children }));
}
/**
 * Tabelle als Kartenliste: je Zeile eine Karte, erst 30, dann „Mehr anzeigen“. Sortieren und
 * Filtern macht das Tool vorher, es übergibt nur die sichtbaren Zeilen. Leere Felder entfallen.
 */
export function MobileCards({ rows, rowKey, fields, empty = 'Keine Einträge.', page = 30, moreLabel = (rest) => `Mehr anzeigen (${rest} weitere)`, selected, onToggle, selectLabel = 'Auswählen', }) {
    const [shown, setShown] = useState(page);
    if (rows.length === 0) {
        return _jsx("div", { style: { padding: '30px 16px', textAlign: 'center', color: 'var(--lt-fg-3)', fontSize: 13 }, children: empty });
    }
    const heading = fields.find((f) => f.heading);
    const rest = fields.filter((f) => f !== heading);
    const blank = (v) => v === null || v === undefined || v === '' || typeof v === 'boolean';
    return (_jsxs("div", { style: { background: 'var(--lt-bg-0)' }, children: [rows.slice(0, shown).map((row, i) => {
                const key = rowKey(row, i);
                return (_jsxs("div", { style: {
                        padding: '12px 16px', borderBottom: '1px solid var(--lt-line-1)', display: 'flex', flexDirection: 'column', gap: 7,
                        background: selected?.has(key) ? 'var(--lt-primary-soft)' : undefined,
                    }, children: [(heading || onToggle) && (_jsxs("div", { style: { display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }, children: [onToggle && (_jsx("label", { style: { display: 'inline-flex', padding: 12, margin: -12, marginRight: -6, cursor: 'pointer' }, children: _jsx("input", { type: "checkbox", checked: selected?.has(key) ?? false, onChange: () => onToggle(key), "aria-label": selectLabel, style: { width: 18, height: 18, margin: 0, accentColor: 'var(--lt-primary)' } }) })), heading && (_jsx("div", { style: {
                                        flex: 1, minWidth: 0, fontSize: 13.5, fontWeight: 600, overflowWrap: 'anywhere',
                                        fontFamily: heading.mono ? 'var(--lt-font-mono)' : 'inherit',
                                    }, children: heading.render(row) }))] })), rest.map((f) => {
                            const value = f.render(row);
                            if (blank(value))
                                return null;
                            return (_jsxs("div", { style: { display: 'flex', gap: 10, fontSize: 12.5, minWidth: 0 }, children: [f.label && (_jsx("span", { className: "lt-eyebrow", style: {
                                            fontSize: 9.5, flex: '0 0 108px', paddingTop: 3, letterSpacing: '0.04em', overflowWrap: 'anywhere',
                                        }, children: f.label })), _jsx("div", { style: {
                                            flex: 1, minWidth: 0, color: 'var(--lt-fg-2)', overflowWrap: 'anywhere',
                                            fontFamily: f.mono ? 'var(--lt-font-mono)' : 'inherit',
                                        }, children: value })] }, f.key));
                        })] }, key));
            }), rows.length > shown && (_jsx("button", { type: "button", onClick: () => setShown(shown + page), style: {
                    width: '100%', minHeight: 46, background: 'var(--lt-bg-1)', border: 'none', fontFamily: 'inherit',
                    borderBottom: '1px solid var(--lt-line-1)', color: 'var(--lt-primary)',
                    fontSize: 13, fontWeight: 600, cursor: 'pointer',
                }, children: moreLabel(rows.length - shown) }))] }));
}
// ── Gerüst ──────────────────────────────────────────────────────────────────
export function MobileWorkbench({ brand = 'Tools', suite = 'LexoTerm Tools', title, action, nav, foot = [], order = 'params', onOrder, theme, onToggleTheme, language, extra, account, params, children, status, statusEnd, version, labels, }) {
    const text = { ...LABELS, ...labels };
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);
    const canReorder = params != null && params !== false && onOrder !== undefined;
    const results = _jsx("div", { style: { minWidth: 0 }, children: children }, "results");
    const config = params ? _jsx("div", { style: { minWidth: 0 }, children: params }, "params") : null;
    return (_jsxs("div", { style: {
            position: 'fixed', inset: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden',
            background: 'var(--lt-bg-1)', color: 'var(--lt-fg-1)',
        }, children: [_jsxs("header", { style: {
                    height: 52, flexShrink: 0, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 10,
                    padding: '0 8px 0 6px', background: 'var(--lt-bg-0)', borderBottom: '1px solid var(--lt-line-1)',
                }, children: [_jsx("button", { type: "button", onClick: () => setOpen(true), "aria-label": text.openMenu, "aria-expanded": open, style: {
                            width: 44, height: 44, flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                            background: 'transparent', border: 'none', color: 'var(--lt-fg-1)', cursor: 'pointer',
                        }, children: _jsx(Icon, { name: "menu", size: 20 }) }), _jsx(Logo, { size: 17 }), _jsxs("div", { style: { display: 'flex', alignItems: 'baseline', gap: 6, flex: 1, minWidth: 0, overflow: 'hidden' }, children: [_jsx("span", { style: { fontSize: 14, color: 'var(--lt-fg-3)', whiteSpace: 'nowrap' }, children: brand }), _jsx("span", { style: { color: 'var(--lt-fg-4)', fontSize: 13 }, children: "/" }), _jsx("span", { style: { fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }, children: title })] }), action] }), _jsx("div", { style: { flex: 1, minHeight: 0, overflowY: 'auto', overflowX: 'hidden' }, children: order === 'results' && canReorder ? [results, config] : [config, results] }), _jsx(StatusBar, { height: 34, style: { flexShrink: 0 }, end: statusEnd, version: version, children: status }), _jsx(MobileMenu, { open: open, onClose: close, suite: suite, nav: nav, foot: foot, text: text, order: canReorder ? order : undefined, onOrder: onOrder, theme: theme, onToggleTheme: onToggleTheme, language: language, extra: extra, account: account })] }));
}
const isGroup = (entry) => 'items' in entry;
function MobileMenu({ open, onClose, suite, nav, foot, text, order, onOrder, theme, onToggleTheme, language, extra, account }) {
    const activeGroup = nav.filter(isGroup).find((g) => g.items.some((it) => it.active))?.label ?? null;
    const [openGroup, setOpenGroup] = useState(activeGroup);
    // Nach einem Seitenwechsel (auch über einen Verweis im Inhalt) steht die passende Gruppe offen.
    const [seenGroup, setSeenGroup] = useState(activeGroup);
    if (seenGroup !== activeGroup) {
        setSeenGroup(activeGroup);
        setOpenGroup(activeGroup);
    }
    useEffect(() => {
        if (!open)
            return;
        const onKey = (e) => { if (e.key === 'Escape')
            onClose(); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [open, onClose]);
    const pick = (item) => ({
        ...item, onSelect: () => { item.onSelect?.(); onClose(); },
    });
    return (
    // `visibility` hält das geschlossene Menü aus der Tab-Reihenfolge und aus Screenreadern heraus.
    _jsxs("div", { style: {
            position: 'fixed', inset: 0, zIndex: 100, visibility: open ? 'visible' : 'hidden',
            transition: `visibility 0s linear ${open ? '0s' : '.24s'}`,
        }, children: [_jsx("div", { onClick: onClose, style: {
                    position: 'absolute', inset: 0, background: 'rgba(8,12,10,0.44)',
                    opacity: open ? 1 : 0, transition: 'opacity .2s ease',
                } }), _jsxs("div", { role: "dialog", "aria-modal": "true", "aria-label": text.navigation, style: {
                    position: 'absolute', top: 0, bottom: 0, left: 0, width: 316, maxWidth: '86%',
                    background: 'var(--lt-bg-0)', borderRight: '1px solid var(--lt-line-1)',
                    boxShadow: open ? 'var(--lt-shadow-pop)' : 'none', display: 'flex', flexDirection: 'column',
                    transform: open ? 'translateX(0)' : 'translateX(-100%)',
                    transition: 'transform .24s cubic-bezier(.4,0,.2,1)',
                }, children: [_jsxs("div", { style: {
                            height: 52, flexShrink: 0, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 10,
                            padding: '0 8px 0 18px', borderBottom: '1px solid var(--lt-line-1)',
                        }, children: [_jsx(Logo, { size: 17 }), _jsx("span", { style: { flex: 1, fontSize: 15, fontWeight: 600 }, children: suite }), _jsx("button", { type: "button", onClick: onClose, "aria-label": text.close, style: {
                                    width: 44, height: 44, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                                    background: 'transparent', border: 'none', color: 'var(--lt-fg-2)', cursor: 'pointer',
                                }, children: _jsx(Icon, { name: "x", size: 16 }) })] }), _jsxs("nav", { "aria-label": text.navigation, style: { flex: 1, overflowY: 'auto', padding: '10px 0' }, children: [_jsx(MobileMenuLabel, { children: text.navigation }), nav.map((entry) => {
                                if (!isGroup(entry))
                                    return _jsx(MobileMenuRow, { ...pick(entry) }, entry.label);
                                const isOpen = openGroup === entry.label;
                                return (_jsxs("div", { children: [_jsx(MobileMenuRow, { icon: entry.icon, label: entry.label, active: entry.items.some((it) => it.active), sub: isOpen ? '▾' : entry.items.length, expanded: isOpen, onSelect: () => setOpenGroup(isOpen ? null : entry.label) }), isOpen && entry.items.map((it) => _jsx(MobileMenuRow, { indent: true, ...pick(it), icon: undefined }, it.label))] }, entry.label));
                            }), foot.length > 0 && _jsx(MenuDivider, { inset: true }), foot.map((it) => _jsx(MobileMenuRow, { ...pick(it) }, it.label)), _jsx(MenuDivider, {}), order && onOrder && (_jsxs(_Fragment, { children: [_jsx(MobileMenuLabel, { children: text.layout }), _jsx(MenuSegmented, { label: text.layout, value: order, onChange: onOrder, options: [{ value: 'params', label: text.paramsFirst }, { value: 'results', label: text.resultsFirst }] })] })), _jsx(MobileMenuLabel, { children: text.appearance }), _jsx(MenuToggle, { icon: "moon", label: text.dark, on: theme === 'dark', onChange: onToggleTheme }), language && (_jsxs(_Fragment, { children: [_jsx(MobileMenuLabel, { children: text.language }), _jsx(MenuSegmented, { label: text.language, value: language.value, options: language.options, onChange: language.onChange })] })), extra && extra.length > 0 && (_jsxs(_Fragment, { children: [_jsx(MenuDivider, {}), _jsx(MobileMenuLabel, { children: text.actions }), extra.map((it) => _jsx(MobileMenuRow, { ...pick(it) }, it.label))] })), account && (_jsxs(_Fragment, { children: [_jsx(MenuDivider, {}), _jsx(MobileMenuLabel, { children: text.account }), account] }))] })] })] }));
}
