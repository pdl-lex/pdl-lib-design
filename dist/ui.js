import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
// Bausteine nach dem Design-Handoff (design_handoff_tools): Flächen, Schaltflächen,
// Eingaben, Auszeichnungen, Dialog.
//
// Alle Farben kommen aus --lt-*. Fest verdrahtete Hexwerte sind hier ein Fehler,
// sonst bricht der dunkle Modus. Wer einen Baustein anders braucht, baut im Tool
// einen eigenen; die Stil-Objekte `cardStyle` und `inputStyle` helfen dabei.
import { useEffect, useRef, useState, } from 'react';
import { Icon } from './icons.js';
import { Kbd } from './widgets.js';
// ── Stil-Objekte ────────────────────────────────────────────────────────────
export const cardStyle = {
    background: 'var(--lt-bg-0)',
    border: '1px solid var(--lt-line-1)',
    borderRadius: 'var(--lt-r-md)',
    boxShadow: 'var(--lt-shadow-1)',
};
export const inputStyle = {
    height: 30, padding: '0 9px', width: '100%', boxSizing: 'border-box',
    background: 'var(--lt-bg-1)', color: 'var(--lt-fg-1)',
    border: '1px solid var(--lt-line-2)', borderRadius: 'var(--lt-r-sm)',
    fontSize: 12.5,
};
// ── Flächen ─────────────────────────────────────────────────────────────────
export function Card({ children, style, className, }) {
    return _jsx("div", { className: className, style: { ...cardStyle, padding: 14, ...style }, children: children });
}
/** Fläche mit Kopfzeile (Titel, Abzeichen, Aktionen) und optionaler Fußzeile. */
export function Panel({ title, badge, actions, children, footer, style, }) {
    return (_jsxs("section", { style: {
            ...cardStyle, display: 'flex', flexDirection: 'column',
            minHeight: 0, minWidth: 0, overflow: 'hidden', ...style,
        }, children: [_jsxs("header", { style: {
                    display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0,
                    padding: '0 10px', minHeight: 38, background: 'var(--lt-bg-1)',
                    borderBottom: '1px solid var(--lt-line-1)',
                }, children: [_jsx("span", { style: { fontSize: 12.5, fontWeight: 600, whiteSpace: 'nowrap' }, children: title }), badge != null && _jsx(MonoBadge, { children: badge }), _jsx("span", { style: { flex: 1 } }), actions] }), _jsx("div", { style: { flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }, children: children }), footer && (_jsx("footer", { style: {
                    flexShrink: 0, borderTop: '1px solid var(--lt-line-1)',
                    background: 'var(--lt-bg-1)', padding: '6px 10px',
                }, children: footer }))] }));
}
/**
 * Aufklappbare Sektion mit Kopfzeile, Chevron und Mono-Abzeichen (Handoff §3).
 * Ohne `open` merkt sie sich den Zustand selbst (Start: `defaultOpen`); mit `open`
 * und `onToggle` steuert das Tool.
 */
export function SectionFold({ title, badge, icon, defaultOpen = true, open: openProp, onToggle, children, }) {
    const [openState, setOpenState] = useState(defaultOpen);
    const open = openProp ?? openState;
    const toggle = onToggle ?? (() => setOpenState((v) => !v));
    return (_jsxs("div", { style: { ...cardStyle, overflow: 'hidden', flexShrink: 0 }, children: [_jsxs("button", { type: "button", onClick: toggle, "aria-expanded": open, style: {
                    display: 'flex', alignItems: 'center', gap: 8, width: '100%',
                    padding: '9px 11px', background: 'var(--lt-bg-1)', border: 0,
                    borderBottom: open ? '1px solid var(--lt-line-1)' : 0,
                    cursor: 'pointer', textAlign: 'left', color: 'var(--lt-fg-1)',
                }, children: [_jsx(Icon, { name: open ? 'chevDown' : 'chevron', size: 11, style: { color: 'var(--lt-fg-4)' } }), icon && _jsx(Icon, { name: icon, size: 13, style: { color: 'var(--lt-fg-3)' } }), _jsx("span", { style: { flex: 1, fontSize: 12, fontWeight: 600 }, children: title }), badge != null && _jsx(MonoBadge, { children: badge })] }), open && (_jsx("div", { style: { padding: 12, display: 'flex', flexDirection: 'column', gap: 10 }, children: children }))] }));
}
// ── Schaltflächen ───────────────────────────────────────────────────────────
const buttonBase = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 7,
    font: 'inherit', lineHeight: 1,
    height: 32, padding: '0 12px', borderRadius: 'var(--lt-r-md)',
    fontSize: 12.5, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
};
const buttonSmall = {
    height: 26, padding: '0 8px', gap: 5, fontSize: 12, borderRadius: 'var(--lt-r-sm)',
};
function ButtonIcon({ icon, size }) {
    return typeof icon === 'string' ? _jsx(Icon, { name: icon, size: size }) : _jsx(Icon, { icon: icon, size: size });
}
export function PrimaryButton({ children, icon, onClick, disabled, full, kbd, title, type = 'button', size = 'md', style }) {
    return (_jsxs("button", { type: type, onClick: onClick, disabled: disabled, title: title, style: {
            ...buttonBase,
            ...(size === 'sm' ? buttonSmall : {}),
            background: disabled ? 'var(--lt-fg-4)' : 'var(--lt-primary)',
            color: 'var(--lt-on-primary)',
            border: `1px solid ${disabled ? 'var(--lt-fg-4)' : 'var(--lt-primary)'}`,
            cursor: disabled ? 'default' : 'pointer',
            width: full ? '100%' : undefined,
            ...style,
        }, children: [icon && _jsx(ButtonIcon, { icon: icon, size: size === 'sm' ? 12 : 13 }), children, kbd && _jsx("span", { style: { opacity: 0.75, marginLeft: 2 }, children: _jsx(Kbd, { children: kbd }) })] }));
}
/** Nebenaktion: weiß mit Rand. Klein (`size="sm"`) für Aktionen im Text oder in Zeilen. */
export function GhostButton({ children, icon, onClick, disabled, full, active, title, type = 'button', size = 'md', style }) {
    return (_jsxs("button", { type: type, onClick: onClick, disabled: disabled, title: title, style: {
            ...buttonBase,
            ...(size === 'sm' ? buttonSmall : {}),
            fontWeight: 500,
            background: active ? 'var(--lt-primary-soft)' : 'var(--lt-bg-0)',
            color: disabled ? 'var(--lt-fg-4)' : active ? 'var(--lt-primary)' : 'var(--lt-fg-1)',
            border: `1px solid ${active ? 'var(--lt-primary-line)' : 'var(--lt-line-1)'}`,
            cursor: disabled ? 'default' : 'pointer',
            width: full ? '100%' : undefined,
            ...style,
        }, children: [icon && _jsx(ButtonIcon, { icon: icon, size: size === 'sm' ? 12 : 13 }), children] }));
}
/**
 * Quadratische Schaltfläche nur mit Icon; `title` dient zugleich als aria-label.
 * Icon per Handoff-Name (`name`) oder direkt als lucide-Icon (`icon`).
 */
export function IconButton({ name, icon, onClick, title, size = 28, active = false, disabled = false, tone, }) {
    const color = disabled
        ? 'var(--lt-fg-4)'
        : tone === 'err' ? 'var(--lt-err)'
            : active ? 'var(--lt-primary)' : 'var(--lt-fg-2)';
    return (_jsx("button", { type: "button", onClick: onClick, title: title, "aria-label": title, disabled: disabled, style: {
            width: size, height: size, display: 'inline-flex', alignItems: 'center',
            justifyContent: 'center', borderRadius: 'var(--lt-r-sm)',
            background: active ? 'var(--lt-primary-soft)' : 'transparent',
            border: `1px solid ${active ? 'var(--lt-primary-line)' : 'transparent'}`,
            color, cursor: disabled ? 'default' : 'pointer', flexShrink: 0, padding: 0,
        }, children: _jsx(Icon, { name: name, icon: icon, size: Math.round(size * 0.5) }) }));
}
// ── Eingaben ────────────────────────────────────────────────────────────────
/**
 * Beschriftetes Feld. Standard ist ein `<label>` um das Eingabeelement. Für Gruppen
 * aus Schaltflächen (z. B. `Segmented`) `group` setzen: Ein `<label>` würde sonst
 * beim Klick auf die Beschriftung die erste Schaltfläche auslösen.
 */
export function Field({ label, hint, group = false, children, }) {
    const style = { display: 'flex', flexDirection: 'column', gap: 5 };
    const content = (_jsxs(_Fragment, { children: [_jsx("span", { style: { fontSize: 12, fontWeight: 500, color: 'var(--lt-fg-2)' }, children: label }), children, hint && _jsx("span", { style: { fontSize: 11, color: 'var(--lt-fg-3)', lineHeight: 1.4 }, children: hint })] }));
    return group
        ? _jsx("div", { role: "group", "aria-label": typeof label === 'string' ? label : undefined, style: style, children: content })
        : _jsx("label", { style: style, children: content });
}
export function TextInput({ value, onChange, placeholder, type = 'text', mono = false, onEnter, onKeyDown, style, inputRef, }) {
    return (_jsx("input", { ref: inputRef, type: type, value: value, placeholder: placeholder, onChange: (e) => onChange(e.target.value), onKeyDown: (e) => {
            onKeyDown?.(e);
            if (onEnter && e.key === 'Enter' && !e.defaultPrevented)
                onEnter();
        }, style: { ...inputStyle, ...(mono ? { fontFamily: 'var(--lt-font-mono)' } : {}), ...style } }));
}
/** Mehrzeiliges Textfeld. Mit `autosize` wächst es mit dem Inhalt (ab `minRows` Zeilen). */
export function TextArea({ value, onChange, placeholder, minRows = 3, autosize = false, mono = false, style, }) {
    const ref = useRef(null);
    useEffect(() => {
        const el = ref.current;
        if (!autosize || !el)
            return;
        el.style.height = 'auto';
        el.style.height = `${el.scrollHeight + 2}px`;
    }, [autosize, value]);
    return (_jsx("textarea", { ref: ref, value: value, placeholder: placeholder, rows: minRows, onChange: (e) => onChange(e.target.value), style: {
            ...inputStyle, height: 'auto', padding: '6px 9px', lineHeight: 1.45,
            resize: autosize ? 'none' : 'vertical', overflow: autosize ? 'hidden' : 'auto',
            ...(mono ? { fontFamily: 'var(--lt-font-mono)' } : {}), ...style,
        } }));
}
/**
 * Zahlenfeld. Standard: immer eine Zahl, Werte außerhalb von min/max werden sofort begrenzt.
 * Mit `nullable` darf das Feld leer sein (`null`, z. B. „auto“ im Platzhalter); begrenzt wird
 * dann erst beim Verlassen, damit sich Werte wie „0,5“ eintippen lassen.
 */
export function NumberInput(props) {
    const { min, max, step = 1, placeholder, mono = false, style } = props;
    const clamp = (n) => Math.min(max ?? Infinity, Math.max(min ?? -Infinity, n));
    return (_jsx("input", { type: "number", value: props.value ?? '', min: min, max: max, step: step, placeholder: placeholder, onChange: (e) => {
            if (props.nullable) {
                if (e.target.value === '') {
                    props.onChange(null);
                    return;
                }
                const next = Number(e.target.value);
                if (!Number.isNaN(next))
                    props.onChange(next);
                return;
            }
            const next = Number(e.target.value);
            if (Number.isNaN(next))
                return;
            props.onChange(clamp(next));
        }, onBlur: () => {
            if (props.nullable && props.value != null && clamp(props.value) !== props.value) {
                props.onChange(clamp(props.value));
            }
        }, style: { ...inputStyle, ...(mono ? { fontFamily: 'var(--lt-font-mono)' } : {}), ...style } }));
}
export function Select({ value, onChange, options, style, }) {
    return (_jsx("select", { value: value, onChange: (e) => onChange(e.target.value), style: { ...inputStyle, ...style }, children: options.map((option) => (_jsx("option", { value: option.value, children: option.label }, option.value))) }));
}
/** Schalter 26×14 mit 12er-Knopf, wie im Handoff beschrieben; `hint` steht grau darunter. */
export function Toggle({ checked, onChange, label, hint, disabled = false, }) {
    return (_jsxs("label", { style: {
            display: 'flex', alignItems: hint ? 'flex-start' : 'center', gap: 9,
            cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.5 : 1,
        }, children: [_jsx("button", { type: "button", role: "switch", "aria-checked": checked, "aria-label": label, disabled: disabled, onClick: () => !disabled && onChange(!checked), style: {
                    width: 26, height: 14, flexShrink: 0, padding: 0, borderRadius: 7,
                    border: `1px solid ${checked ? 'var(--lt-primary)' : 'var(--lt-line-3)'}`,
                    background: checked ? 'var(--lt-primary)' : 'var(--lt-bg-2)',
                    cursor: disabled ? 'default' : 'pointer', position: 'relative',
                    transition: 'background .12s ease', marginTop: hint ? 2 : 0,
                }, children: _jsx("span", { style: {
                        position: 'absolute', top: 0, left: checked ? 12 : 0, width: 12, height: 12,
                        borderRadius: '50%', background: checked ? 'var(--lt-on-primary)' : 'var(--lt-bg-0)',
                        boxShadow: 'var(--lt-shadow-1)', transition: 'left .12s ease',
                    } }) }), _jsxs("span", { style: { fontSize: 12.5, flex: 1 }, children: [label, hint && (_jsx("span", { style: { display: 'block', fontSize: 11, color: 'var(--lt-fg-3)', marginTop: 2, lineHeight: 1.4 }, children: hint }))] })] }));
}
/**
 * Kontrollkästchen, optional mit Farbfeld (`swatch`) und Anzahl rechts. Bei mehrzeiligen
 * Beschriftungen `align="start"`: das Kästchen steht dann an der ersten Zeile.
 */
export function Checkbox({ checked, onChange, label, swatch, count, disabled = false, align = 'center', }) {
    return (_jsxs("label", { style: {
            display: 'flex', alignItems: align === 'start' ? 'flex-start' : 'center', gap: 8,
            cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.45 : 1,
        }, children: [_jsx("input", { type: "checkbox", checked: checked, disabled: disabled, onChange: (e) => onChange(e.target.checked), style: {
                    accentColor: 'var(--lt-primary)', width: 14, height: 14, flexShrink: 0, margin: 0,
                    marginTop: align === 'start' ? 2 : 0,
                } }), swatch && (_jsx("span", { style: { width: 10, height: 10, borderRadius: 2, background: swatch, flexShrink: 0 } })), _jsx("span", { style: { fontSize: 12.5, flex: 1, minWidth: 0 }, children: label }), count != null && _jsx(MonoBadge, { children: count })] }));
}
export function RangeSlider({ value, min, max, step = 1, onChange, label, marks, }) {
    return (_jsxs("div", { style: { display: 'flex', flexDirection: 'column', gap: 2 }, children: [_jsxs("div", { style: { display: 'flex', alignItems: 'center', gap: 10 }, children: [_jsx("input", { type: "range", min: min, max: max, step: step, value: value, "aria-label": label, onChange: (e) => onChange(Number(e.target.value)), style: { flex: 1, accentColor: 'var(--lt-primary)', minWidth: 0 } }), _jsx(MonoBadge, { children: value })] }), marks && (_jsx("div", { style: {
                    display: 'flex', justifyContent: 'space-between',
                    fontFamily: 'var(--lt-font-mono)', fontSize: 10, color: 'var(--lt-fg-4)',
                }, children: marks.map((mark) => _jsx("span", { children: mark }, mark)) }))] }));
}
// ── Auszeichnungen ──────────────────────────────────────────────────────────
export function MonoBadge({ children, title }) {
    return (_jsx("span", { title: title, style: {
            fontFamily: 'var(--lt-font-mono)', fontSize: 10.5, color: 'var(--lt-fg-3)',
            background: 'var(--lt-bg-2)', padding: '1px 6px', borderRadius: 'var(--lt-r-xs)',
            whiteSpace: 'nowrap', flexShrink: 0,
        }, children: children }));
}
const TONES = {
    primary: { fg: 'var(--lt-primary-strong)', bg: 'var(--lt-primary-soft)', line: 'var(--lt-primary-line)' },
    info: { fg: 'var(--lt-info)', bg: 'var(--lt-info-soft)', line: 'var(--lt-info-line)' },
    warn: { fg: 'var(--lt-warn)', bg: 'var(--lt-warn-soft)', line: 'var(--lt-warn-line)' },
    err: { fg: 'var(--lt-err)', bg: 'var(--lt-err-soft)', line: 'var(--lt-err-line)' },
    neutral: { fg: 'var(--lt-fg-2)', bg: 'var(--lt-bg-2)', line: 'var(--lt-line-2)' },
};
export function Badge({ children, tone = 'neutral' }) {
    const c = TONES[tone];
    return (_jsx("span", { style: {
            fontSize: 11, fontWeight: 500, color: c.fg, background: c.bg,
            border: `1px solid ${c.line}`, padding: '2px 7px',
            borderRadius: 'var(--lt-r-xs)', whiteSpace: 'nowrap',
        }, children: children }));
}
/** Pille, mit `onRemove` als Schaltfläche mit ×: im Handoff die Darstellung gewählter Tags. */
export function Pill({ children, tone = 'err', onRemove, title, count, }) {
    const c = TONES[tone];
    const content = (_jsxs(_Fragment, { children: [_jsx("span", { style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }, children: children }), count != null && _jsx("span", { style: { opacity: 0.6 }, children: count }), onRemove && _jsx(Icon, { name: "x", size: 8, style: { opacity: 0.55 } })] }));
    const shape = {
        display: 'inline-flex', alignItems: 'center', gap: 4,
        padding: onRemove ? '2px 5px 2px 7px' : '2px 7px',
        background: c.bg, color: c.fg, border: `1px solid ${c.line}`,
        borderRadius: 'var(--lt-r-xs)', fontSize: 11, fontFamily: 'var(--lt-font-mono)',
        lineHeight: 1.35, maxWidth: '100%',
    };
    if (!onRemove)
        return _jsx("span", { title: title, style: shape, children: content });
    return (_jsx("button", { type: "button", title: title, onClick: onRemove, style: { ...shape, cursor: 'pointer' }, children: content }));
}
export function Callout({ children, tone = 'info', icon, }) {
    const c = TONES[tone];
    return (_jsxs("div", { style: {
            display: 'flex', gap: 8, alignItems: 'flex-start',
            background: c.bg, border: `1px solid ${c.line}`, color: c.fg,
            borderRadius: 'var(--lt-r-sm)', padding: '9px 11px', fontSize: 12, lineHeight: 1.45,
        }, children: [icon && _jsx(Icon, { name: icon, size: 13, style: { flexShrink: 0, marginTop: 1 } }), _jsx("div", { style: { minWidth: 0 }, children: children })] }));
}
export function Eyebrow({ children }) {
    return _jsx("div", { className: "lt-eyebrow", children: children });
}
/** Platzhalter für eine leere Fläche, mittig, mit optionalem Icon. */
export function EmptyState({ icon, children }) {
    return (_jsxs("div", { style: {
            flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', gap: 8,
            alignItems: 'center', justifyContent: 'center', padding: 24, textAlign: 'center',
            color: 'var(--lt-fg-3)', fontSize: 12.5, lineHeight: 1.5,
        }, children: [icon && _jsx(Icon, { name: icon, size: 22, style: { color: 'var(--lt-fg-4)' } }), _jsx("div", { style: { maxWidth: 340 }, children: children })] }));
}
// ── Dialog ──────────────────────────────────────────────────────────────────
/** Modaler Dialog. Esc und Klick auf den Hintergrund schließen. */
export function Dialog({ title, icon, onClose, children, width = 560, closeLabel = 'Schließen', }) {
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') {
                e.stopPropagation();
                onClose();
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [onClose]);
    return (_jsx("div", { onClick: onClose, style: {
            position: 'fixed', inset: 0, zIndex: 200,
            background: 'rgba(8,12,10,0.42)', backdropFilter: 'blur(1.5px)',
            display: 'flex', justifyContent: 'center', alignItems: 'flex-start', paddingTop: '7%',
        }, children: _jsxs("div", { onClick: (e) => e.stopPropagation(), role: "dialog", "aria-modal": "true", "aria-label": title, style: {
                width: `min(${width}px, 92vw)`, maxHeight: '80vh',
                background: 'var(--lt-bg-2)', border: '1px solid var(--lt-line-2)',
                borderRadius: 'var(--lt-r-md)', boxShadow: 'var(--lt-shadow-pop)',
                overflow: 'hidden', display: 'flex', flexDirection: 'column',
            }, children: [_jsxs("div", { style: {
                        display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px',
                        background: 'var(--lt-bg-0)', borderBottom: '1px solid var(--lt-line-1)', flexShrink: 0,
                    }, children: [icon && _jsx(Icon, { name: icon, size: 15, style: { color: 'var(--lt-primary)' } }), _jsx("span", { style: { fontSize: 14, fontWeight: 600, flex: 1 }, children: title }), _jsx(IconButton, { name: "x", size: 24, onClick: onClose, title: closeLabel })] }), _jsx("div", { className: "lt-scroll", style: { padding: 16, overflowY: 'auto', flex: 1 }, children: children })] }) }));
}
/**
 * Versteckter Datei-Eingang plus auslösende Schaltfläche. `onPick` bekommt immer
 * eine Liste; mit `multiple` oder `directory` auch mehrere Dateien.
 */
export function FilePicker({ label, icon = 'upload', accept, multiple = false, directory = false, disabled = false, onPick, full, primary = false, }) {
    const ref = useRef(null);
    const Button = primary ? PrimaryButton : GhostButton;
    // webkitdirectory/directory sind nicht standardisiert und fehlen in den JSX-Typen;
    // sie werden als DOM-Attribute gesetzt. Über eine Callback-Ref statt useEffect, weil
    // das Element erst beim Moduswechsel montiert werden kann.
    const setRef = (el) => {
        ref.current = el;
        if (el && directory)
            for (const attr of ['webkitdirectory', 'directory'])
                el.setAttribute(attr, '');
    };
    return (_jsxs(_Fragment, { children: [_jsx("input", { ref: setRef, type: "file", accept: accept, multiple: multiple || directory, style: { display: 'none' }, onChange: (e) => {
                    const files = Array.from(e.target.files ?? []);
                    e.target.value = ''; // dieselbe Auswahl erneut zulassen
                    if (files.length)
                        onPick(files);
                } }), _jsx(Button, { icon: icon, disabled: disabled, full: full, onClick: () => ref.current?.click(), children: label })] }));
}
