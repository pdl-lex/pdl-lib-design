import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
// Seiten, die in jedem Werkzeug gleich aussehen: Informationen (KONVENTIONEN §8) und
// API-Referenz (§19), dazu der Fuß der Navigation, über den man sie erreicht (§13).
import { useState } from 'react';
import { Icon } from './icons.js';
import { Badge, Card, GhostButton } from './ui.js';
const TEXT = {
    de: {
        info: 'Informationen', about: 'Über dieses Werkzeug', version: 'Version', software: 'Genutzte Software',
        thanks: 'Wir danken den Autorinnen und Autoren der verwendeten Software, allen voran:',
        license: 'Lizenz',
        codeLicense: 'Quelltext und Dokumentation dieses Werkzeugs stehen unter',
        codeAt: 'Quelltext:',
        concept: 'Konzeption & Programmierung',
        project: 'Neue Potenziale für die Digitale Lexikographie des Deutschen',
        academy: 'Bayerische Akademie der Wissenschaften',
        storage: 'Gespeicherte Daten',
        imprint: 'Impressum und Datenschutz', imprintLink: 'Impressum der BAdW', privacyLink: 'Datenschutz der BAdW',
        summary: 'Kurzfassung', carrier: 'Träger', source: 'Quelltext',
        api: 'Schnittstelle', docs: 'Interaktive Dokumentation', schema: 'OpenAPI-Schema (JSON)',
        copy: 'In Zwischenablage kopieren',
    },
    en: {
        info: 'About', about: 'About this tool', version: 'Version', software: 'Software used',
        thanks: 'We thank the authors of the software used, above all:',
        license: 'Licence',
        codeLicense: 'Source code and documentation of this tool are available under',
        codeAt: 'Source code:',
        concept: 'Concept & programming',
        project: 'Neue Potenziale für die Digitale Lexikographie des Deutschen',
        academy: 'Bavarian Academy of Sciences and Humanities',
        storage: 'Stored data',
        imprint: 'Legal notice and privacy', imprintLink: 'Legal notice of the BAdW (in German)',
        privacyLink: 'Privacy policy of the BAdW (in German)',
        summary: 'Summary', carrier: 'Institution', source: 'Source code',
        api: 'Interface', docs: 'Interactive documentation', schema: 'OpenAPI schema (JSON)',
        copy: 'Copy to clipboard',
    },
};
// ── Rahmen ──────────────────────────────────────────────────────────────────
/**
 * Arbeitsfläche für Textseiten (Informationen, API-Referenz): Titelzeile mit Zusatz,
 * scrollbarer Inhalt, höchstens `maxWidth` breit. Liegt im Raster auf `main`.
 */
export function TextPage({ title, meta, maxWidth = 680, children }) {
    return (_jsx("main", { className: "lt-scroll", style: {
            gridArea: 'main', minHeight: 0, minWidth: 0, overflowY: 'auto',
            background: 'var(--lt-bg-1)', padding: '18px 20px',
        }, children: _jsxs("div", { style: { maxWidth, display: 'flex', flexDirection: 'column', gap: 14 }, children: [_jsxs("div", { style: { display: 'flex', alignItems: 'baseline', columnGap: 10, flexWrap: 'wrap' }, children: [_jsx("h2", { style: { margin: 0, fontSize: 16, fontWeight: 600 }, children: title }), meta != null && (_jsx("span", { style: {
                                fontSize: 11.5, color: 'var(--lt-fg-3)', fontFamily: 'var(--lt-font-mono)', overflowWrap: 'anywhere',
                            }, children: meta }))] }), children] }) }));
}
// ── Informationen ───────────────────────────────────────────────────────────
const LICENSE_URL = 'https://creativecommons.org/licenses/by/4.0/';
const repoUrl = (repo) => `https://github.com/pdl-lex/${repo}`;
/** Absatz ohne Außenabstand; den Abstand setzt der umgebende Abschnitt. */
export function InfoText({ children }) {
    return _jsx("p", { style: { margin: 0 }, children: children });
}
/** Externer Verweis in neuem Tab; ohne `children` steht die Adresse da. */
export function InfoLink({ href, children }) {
    return (_jsx("a", { href: href, target: "_blank", rel: "noreferrer", style: { color: 'var(--lt-info)', overflowWrap: 'anywhere' }, children: children ?? href }));
}
/** Abschnitt der Info-Seite: Karte mit Überschrift in Versalien. */
export function InfoSection({ title, children }) {
    return (_jsxs(Card, { children: [_jsx("h3", { className: "lt-eyebrow", style: { margin: '0 0 6px' }, children: title }), _jsx("div", { style: {
                    fontSize: 12.5, color: 'var(--lt-fg-2)', lineHeight: 1.6,
                    display: 'flex', flexDirection: 'column', gap: 8,
                }, children: children })] }));
}
/**
 * Inhalt der Seite „Informationen“ in der festen Reihenfolge: Über dieses Werkzeug (mit
 * Version) · eigene Abschnitte (`children`: Daten & Modelle, Literatur …) · Genutzte
 * Software · Lizenz · Konzeption & Programmierung · Gespeicherte Daten · Impressum und
 * Datenschutz. Rahmen und Titelzeile setzt das Tool.
 */
export function InfoPage({ repo, version, about, children, software, license, storage, language = 'de', }) {
    const t = TEXT[language];
    return (_jsxs("div", { style: { maxWidth: 680, display: 'flex', flexDirection: 'column', gap: 14 }, children: [_jsxs(InfoSection, { title: t.about, children: [about, _jsxs(InfoText, { children: [t.version, " ", version] })] }), children, _jsxs(InfoSection, { title: t.software, children: [_jsx(InfoText, { children: t.thanks }), software.map((item) => (_jsxs(InfoText, { children: [item.name, ": ", _jsx(InfoLink, { href: item.url })] }, item.name)))] }), _jsxs(InfoSection, { title: t.license, children: [_jsxs(InfoText, { children: [t.codeLicense, " ", _jsx(InfoLink, { href: LICENSE_URL, children: "CC BY 4.0" }), ", \u00A9 Wolfgang Huang, ", t.academy, "."] }), license, _jsxs(InfoText, { children: [t.codeAt, " ", _jsx(InfoLink, { href: repoUrl(repo) })] })] }), _jsx(InfoSection, { title: t.concept, children: _jsxs(InfoText, { children: ["Wolfgang Huang", _jsx("br", {}), _jsx(InfoLink, { href: "https://pdl.badw.de", children: t.project }), _jsx("br", {}), t.academy] }) }), _jsx(InfoSection, { title: t.storage, children: storage }), _jsxs(InfoSection, { title: t.imprint, children: [_jsx(InfoText, { children: _jsx(InfoLink, { href: "https://badw.de/impressum", children: t.imprintLink }) }), _jsx(InfoText, { children: _jsx(InfoLink, { href: "https://badw.de/datenschutz", children: t.privacyLink }) })] })] }));
}
function FactCard({ title, facts }) {
    return (_jsxs(Card, { style: { flexShrink: 0 }, children: [_jsx("div", { style: { fontSize: 12, fontWeight: 600, marginBottom: 6 }, children: title }), _jsx("div", { style: {
                    fontSize: 11.5, color: 'var(--lt-fg-3)', lineHeight: 1.7,
                    fontFamily: 'var(--lt-font-mono)', overflowWrap: 'anywhere',
                }, children: facts.map((fact, index) => _jsx("div", { children: fact }, index)) })] }));
}
/** Karte „Kurzfassung“ für die Parameter-Spalte neben der Info-Seite. */
export function InfoSummary({ repo, version, language = 'de' }) {
    const t = TEXT[language];
    return (_jsx(FactCard, { title: t.summary, facts: [
            `${t.version}: ${version}`,
            `${t.license}: CC BY 4.0`,
            `${t.carrier}: BAdW`,
            _jsxs(_Fragment, { children: [t.source, ": ", _jsx(InfoLink, { href: repoUrl(repo), children: repo })] }),
        ] }));
}
// ── API-Referenz ────────────────────────────────────────────────────────────
/** Karten für die Parameter-Spalte neben der API-Referenz: Eckdaten, Swagger UI, OpenAPI. */
export function ApiSummary({ base, facts, language = 'de' }) {
    const t = TEXT[language];
    const open = (path) => window.open(base + path, '_blank', 'noopener');
    return (_jsxs(_Fragment, { children: [_jsx(FactCard, { title: t.api, facts: facts }), _jsxs(Card, { style: { flexShrink: 0 }, children: [_jsx("div", { style: { fontSize: 12, fontWeight: 600, marginBottom: 8 }, children: t.docs }), _jsxs("div", { style: { display: 'flex', flexDirection: 'column', gap: 8 }, children: [_jsx(GhostButton, { icon: "book", onClick: () => open('/docs'), children: "Swagger UI (/docs)" }), _jsx(GhostButton, { icon: "file", onClick: () => open('/openapi.json'), children: t.schema })] })] })] }));
}
const METHOD_TONE = { GET: 'info', POST: 'primary', PUT: 'warn', DELETE: 'err' };
/** Karte zu einem Endpunkt: Methode, Pfad, darunter Beschreibung und Beispiele. */
export function Endpoint({ method, path, children }) {
    return (_jsxs(Card, { children: [_jsxs("div", { style: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, flexWrap: 'wrap' }, children: [_jsx(Badge, { tone: METHOD_TONE[method], children: method }), _jsx("code", { style: {
                            fontFamily: 'var(--lt-font-mono)', fontSize: 12.5, fontWeight: 600,
                            color: 'var(--lt-fg-1)', overflowWrap: 'anywhere',
                        }, children: path })] }), _jsx("div", { style: {
                    display: 'flex', flexDirection: 'column', gap: 10,
                    fontSize: 12.5, color: 'var(--lt-fg-2)', lineHeight: 1.55,
                }, children: children })] }));
}
/** Quelltext-Beispiel mit Kopierknopf. */
export function CodeBlock({ label, code, language = 'de' }) {
    const [copied, setCopied] = useState(false);
    const copy = () => {
        // Ohne HTTPS gibt es keine Zwischenablage; dann bleibt das Häkchen aus.
        void navigator.clipboard?.writeText(code).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1400);
        });
    };
    return (_jsxs("div", { style: { minWidth: 0 }, children: [label != null && _jsx("div", { className: "lt-eyebrow", style: { margin: '0 0 4px' }, children: label }), _jsxs("div", { style: { position: 'relative' }, children: [_jsx("pre", { style: {
                            margin: 0, padding: '10px 38px 10px 12px', background: 'var(--lt-bg-2)',
                            border: '1px solid var(--lt-line-1)', borderRadius: 'var(--lt-r-sm)',
                            fontSize: 11.5, lineHeight: 1.55, fontFamily: 'var(--lt-font-mono)',
                            color: 'var(--lt-fg-1)', overflowX: 'auto',
                        }, children: code }), _jsx("button", { type: "button", onClick: copy, title: TEXT[language].copy, "aria-label": TEXT[language].copy, style: {
                            position: 'absolute', top: 6, right: 6, width: 24, height: 24, padding: 0,
                            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                            background: 'var(--lt-bg-0)', border: '1px solid var(--lt-line-1)',
                            borderRadius: 'var(--lt-r-sm)', color: copied ? 'var(--lt-primary)' : 'var(--lt-fg-3)',
                            cursor: 'pointer',
                        }, children: _jsx(Icon, { name: copied ? 'check' : 'copy', size: 11 }) })] })] }));
}
/**
 * Unterster Block der Navigation, abgesetzt durch eine Linie. Reihenfolge der Einträge:
 * API-Referenz, Informationen, Einstellungen (was es nicht gibt, entfällt).
 */
export function RailFoot({ expanded, items, style }) {
    const select = (item) => (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
            return;
        event.preventDefault();
        item.onSelect();
    };
    return (_jsx("div", { style: {
            flexShrink: 0, marginTop: 'auto', padding: 8, borderTop: '1px solid var(--lt-line-1)',
            display: 'flex', flexDirection: 'column', gap: 2, alignItems: expanded ? 'stretch' : 'center', ...style,
        }, children: items.map((item) => (_jsxs("a", { href: item.href, onClick: select(item), title: expanded ? undefined : item.label, "aria-label": item.label, "aria-current": item.active ? 'page' : undefined, style: {
                display: 'flex', alignItems: 'center', gap: 10, boxSizing: 'border-box',
                ...(expanded ? { padding: '7px 8px' } : { width: 40, height: 40, justifyContent: 'center' }),
                background: item.active ? 'var(--lt-primary-soft)' : 'transparent',
                border: `1px solid ${item.active ? 'var(--lt-primary-line)' : 'transparent'}`,
                borderRadius: 'var(--lt-r-md)', textDecoration: 'none', whiteSpace: 'nowrap',
                color: item.active ? 'var(--lt-primary)' : 'var(--lt-fg-2)',
                fontSize: 13, fontWeight: item.active ? 600 : 400,
            }, children: [_jsx(Icon, { name: item.icon, size: expanded ? 15 : 16, style: { flexShrink: 0 } }), expanded && _jsx("span", { children: item.label })] }, item.href))) }));
}
