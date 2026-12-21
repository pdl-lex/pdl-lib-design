import { type CSSProperties, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { type IconName } from './icons.js';
export type StackOrder = 'params' | 'results';
/** Gemerkte Stapelfolge (localStorage), Schlüssel mit Tool-Präfix, z. B. `dictgraph.mobileOrder`. */
export declare function useStackOrder(key: string, initial?: StackOrder): [StackOrder, (order: StackOrder) => void];
export interface MobileNavItem {
    label: string;
    /** Handoff-Name oder lucide-Icon; in Gruppen ohne Wirkung. */
    icon?: IconName | LucideIcon;
    active?: boolean;
    disabled?: boolean;
    /** Kleine Angabe rechts, z. B. die Zahl laufender Jobs. */
    sub?: ReactNode;
    /** Adresse der Ansicht (`routeHref`), damit „In neuem Tab öffnen“ geht. */
    href?: string;
    onSelect?: () => void;
}
/** Aufklappbare Gruppe der Navigation; die Gruppe der aktiven Seite ist beim Öffnen aufgeklappt. */
export interface MobileNavGroup {
    label: string;
    icon?: IconName | LucideIcon;
    items: readonly MobileNavItem[];
}
export interface MobileLabels {
    openMenu: string;
    close: string;
    navigation: string;
    layout: string;
    paramsFirst: string;
    resultsFirst: string;
    appearance: string;
    dark: string;
    language: string;
    actions: string;
    account: string;
}
export declare function MobileMenuLabel({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
/** Zeile im Menü, 46 px hoch. Ohne `onSelect` nur Anzeige (z. B. der Benutzername). */
export declare function MobileMenuRow({ icon, label, active, disabled, sub, href, onSelect, indent, expanded }: MobileNavItem & {
    indent?: boolean;
    /** Nur für Zeilen, die etwas aufklappen. */
    expanded?: boolean;
}): import("react").JSX.Element;
/** Hauptaktion in der Kopfzeile (Prüfen, Vorhersagen …), je Ansicht höchstens eine. */
export declare function MobileAction({ icon, disabled, busy, onClick, children }: {
    icon?: IconName;
    disabled?: boolean;
    busy?: boolean;
    onClick: () => void;
    children: ReactNode;
}): import("react").JSX.Element;
/** Parameter-Bereich: derselbe Modulkopf wie am Desktop, darunter die Karten, optional die Aktionszeile. */
export declare function MobileParams({ eyebrow, title, tag, description, footer, bare, children }: {
    eyebrow?: ReactNode;
    title: ReactNode;
    tag?: ReactNode;
    description?: ReactNode;
    footer?: ReactNode;
    /** Der Inhalt bringt Innenabstand und Anordnung selbst mit. */
    bare?: boolean;
    children?: ReactNode;
}): import("react").JSX.Element;
/**
 * Feste Höhe für Flächen, die sich ihren Platz sonst vom Raster holen (Diagramm, Graph, 3D, AG Grid).
 * Bleibt unter der Bildschirmhöhe, damit man daneben und darunter weiterscrollen kann.
 */
export declare function MobileFill({ height, style, children }: {
    height?: string | number;
    style?: CSSProperties;
    children: ReactNode;
}): import("react").JSX.Element;
/** Feld einer Ergebnis-Karte; das erste mit `heading` steht als Titel oben. */
export interface MobileCardField<T> {
    key: string;
    label: string;
    render: (row: T) => ReactNode;
    heading?: boolean;
    mono?: boolean;
}
/**
 * Tabelle als Kartenliste: je Zeile eine Karte, erst 30, dann „Mehr anzeigen“. Sortieren und
 * Filtern macht das Tool vorher, es übergibt nur die sichtbaren Zeilen. Leere Felder entfallen.
 */
export declare function MobileCards<T>({ rows, rowKey, fields, empty, page, moreLabel, selected, onToggle, selectLabel, }: {
    rows: readonly T[];
    rowKey: (row: T, index: number) => string;
    fields: readonly MobileCardField<T>[];
    empty?: ReactNode;
    page?: number;
    moreLabel?: (rest: number) => string;
    /** Mehrfachauswahl: Schlüssel der gewählten Zeilen. */
    selected?: ReadonlySet<string>;
    onToggle?: (key: string) => void;
    selectLabel?: string;
}): import("react").JSX.Element;
export declare function MobileWorkbench({ brand, suite, title, action, nav, foot, order, onOrder, theme, onToggleTheme, language, extra, account, params, children, status, statusEnd, version, labels, }: {
    /** Erster Teil des Pfads in der Kopfzeile. */
    brand?: string;
    /** Name im Kopf des Menüs. */
    suite?: string;
    title: ReactNode;
    /** Hauptaktion (`MobileAction`). */
    action?: ReactNode;
    nav: readonly (MobileNavItem | MobileNavGroup)[];
    /** API-Referenz, Informationen, Einstellungen (wie `RailFoot`). */
    foot?: readonly MobileNavItem[];
    order?: StackOrder;
    /** Fehlt er oder gibt es keine Parameter, entfällt der Schalter im Menü. */
    onOrder?: (order: StackOrder) => void;
    theme: 'light' | 'dark';
    onToggleTheme: () => void;
    language?: {
        value: string;
        options: readonly {
            value: string;
            label: string;
        }[];
        onChange: (value: string) => void;
    };
    /** Weitere Aktionen im Menü („Export“, „Alles zurücksetzen“); schließen das Menü. */
    extra?: readonly MobileNavItem[];
    /** Zeilen (`MobileMenuRow`) unter „Konto“. */
    account?: ReactNode;
    /** Parameter-Bereich, meist `MobileParams`. */
    params?: ReactNode;
    /** Ergebnis bzw. Seite. */
    children: ReactNode;
    /** `StatusItem`s: höchstens zwei, mehr passt nicht. */
    status?: ReactNode;
    statusEnd?: ReactNode;
    version?: string;
    labels?: Partial<MobileLabels>;
}): import("react").JSX.Element;
