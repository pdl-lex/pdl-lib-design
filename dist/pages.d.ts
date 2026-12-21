import { type CSSProperties, type ReactNode } from 'react';
import { type IconName } from './icons.js';
export type PageLanguage = 'de' | 'en';
/**
 * Arbeitsfläche für Textseiten (Informationen, API-Referenz): Titelzeile mit Zusatz,
 * scrollbarer Inhalt, höchstens `maxWidth` breit. Liegt im Raster auf `main`.
 */
export declare function TextPage({ title, meta, maxWidth, children }: {
    title: ReactNode;
    meta?: ReactNode;
    maxWidth?: number;
    children: ReactNode;
}): import("react").JSX.Element;
/** Absatz ohne Außenabstand; den Abstand setzt der umgebende Abschnitt. */
export declare function InfoText({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
/** Externer Verweis in neuem Tab; ohne `children` steht die Adresse da. */
export declare function InfoLink({ href, children }: {
    href: string;
    children?: ReactNode;
}): import("react").JSX.Element;
/** Abschnitt der Info-Seite: Karte mit Überschrift in Versalien. */
export declare function InfoSection({ title, children }: {
    title: ReactNode;
    children: ReactNode;
}): import("react").JSX.Element;
/**
 * Inhalt der Seite „Informationen“ in der festen Reihenfolge: Über dieses Werkzeug (mit
 * Version) · eigene Abschnitte (`children`: Daten & Modelle, Literatur …) · Genutzte
 * Software · Lizenz · Konzeption & Programmierung · Gespeicherte Daten · Impressum und
 * Datenschutz. Rahmen und Titelzeile setzt das Tool.
 */
export declare function InfoPage({ repo, version, about, children, software, license, storage, language, }: {
    /** Name des GitHub-Repos unter pdl-lex, z. B. `pdl-lt-dictgraph`. */
    repo: string;
    version: string;
    about: ReactNode;
    children?: ReactNode;
    software: readonly {
        name: string;
        url: string;
    }[];
    /** Lizenz der Daten und Modelle; die des Codes steht schon da. */
    license?: ReactNode;
    /** Was Browser und Server speichern (Cookies, localStorage, Uploads). */
    storage: ReactNode;
    language?: PageLanguage;
}): import("react").JSX.Element;
/** Karte „Kurzfassung“ für die Parameter-Spalte neben der Info-Seite. */
export declare function InfoSummary({ repo, version, language }: {
    repo: string;
    version: string;
    language?: PageLanguage;
}): import("react").JSX.Element;
/** Karten für die Parameter-Spalte neben der API-Referenz: Eckdaten, Swagger UI, OpenAPI. */
export declare function ApiSummary({ base, facts, language }: {
    /** Ursprung des Servers, ohne Pfad (`/docs` und `/openapi.json` hängen daran). */
    base: string;
    facts: readonly ReactNode[];
    language?: PageLanguage;
}): import("react").JSX.Element;
declare const METHOD_TONE: {
    readonly GET: "info";
    readonly POST: "primary";
    readonly PUT: "warn";
    readonly DELETE: "err";
};
/** Karte zu einem Endpunkt: Methode, Pfad, darunter Beschreibung und Beispiele. */
export declare function Endpoint({ method, path, children }: {
    method: keyof typeof METHOD_TONE;
    path: string;
    children: ReactNode;
}): import("react").JSX.Element;
/** Quelltext-Beispiel mit Kopierknopf. */
export declare function CodeBlock({ label, code, language }: {
    label?: ReactNode;
    code: string;
    language?: PageLanguage;
}): import("react").JSX.Element;
export interface RailFootItem {
    icon: IconName;
    label: string;
    active: boolean;
    /** Adresse der Ansicht (`routeHref`), damit „In neuem Tab öffnen“ geht. */
    href: string;
    onSelect: () => void;
}
/**
 * Unterster Block der Navigation, abgesetzt durch eine Linie. Reihenfolge der Einträge:
 * API-Referenz, Informationen, Einstellungen (was es nicht gibt, entfällt).
 */
export declare function RailFoot({ expanded, items, style }: {
    expanded: boolean;
    items: readonly RailFootItem[];
    style?: CSSProperties;
}): import("react").JSX.Element;
export {};
