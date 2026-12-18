import { type CSSProperties, type ReactNode } from 'react';
export type StatusTone = 'ok' | 'warn' | 'err' | 'off';
/** Farbiger Punkt (6 px) für Zustände. */
export declare function StatusDot({ tone }: {
    tone: StatusTone;
}): import("react").JSX.Element;
export declare function StatusItem({ tone, label, title, shrink, onClick, children }: {
    /** Punkt vor dem Eintrag. */
    tone?: StatusTone;
    /** Schlüssel, gedämpft vor dem Wert, z. B. „Daten:“. */
    label?: ReactNode;
    /** Tooltip; bei `shrink` und reinem Text ist der Wert selbst der Tooltip. */
    title?: string;
    /** Darf mit Auslassungspunkten kürzen, wenn der Platz nicht reicht. */
    shrink?: boolean;
    /** Macht den Eintrag zum Knopf (z. B. Sprachkürzel). */
    onClick?: () => void;
    children?: ReactNode;
}): import("react").JSX.Element;
export declare function StatusBar({ version, end, children, gridArea, height, style }: {
    /** Ohne führendes „v“, meist `__APP_VERSION__`. */
    version?: string;
    /** Rechte Gruppe vor der Version, z. B. das Sprachkürzel. */
    end?: ReactNode;
    /** Linke Gruppe: `StatusItem`s. */
    children?: ReactNode;
    gridArea?: string;
    height?: number;
    style?: CSSProperties;
}): import("react").JSX.Element;
