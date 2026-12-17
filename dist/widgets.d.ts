import { type CSSProperties, type ReactNode } from 'react';
export interface SparkDatum {
    name: string;
    count: number;
    pct?: number;
}
export declare function Sparkbars({ data, max, color, width, height, gap, interactive, activeIndex, onSelect, formatCount, }: {
    data: SparkDatum[];
    max?: number;
    color?: string;
    width?: number;
    height?: number;
    gap?: number;
    interactive?: boolean;
    activeIndex?: number | null;
    onSelect?: (index: number) => void;
    /** Zahlformat im Tooltip, z. B. mit Tausenderpunkten. */
    formatCount?: (value: number) => string;
}): import("react").JSX.Element;
/** Waagrechter Balken, z. B. für Fortschritt oder Anteile. Ein Wert über 0 bleibt sichtbar. */
export declare function HBar({ value, max, color, track, height, radius, }: {
    value: number;
    max: number;
    color?: string;
    track?: string;
    height?: number;
    radius?: number;
}): import("react").JSX.Element;
/** Zeichenweiser Diff: zeigt b, gegenüber a geänderte Zeichen hervorgehoben. */
export declare function Diff({ a, b }: {
    a: string;
    b: string;
}): import("react").JSX.Element;
export type SegmentedOption<T extends string | number> = T | {
    value: T;
    label: ReactNode;
    title?: string;
};
/**
 * Umschalter mit wenigen Optionen. Optionen als Werte (Zeichenkette oder Zahl) oder als
 * `{ value, label, title }`; `title` erscheint als Tooltip.
 */
export declare function Segmented<T extends string | number>({ options, value, onChange, full, }: {
    options: readonly SegmentedOption<T>[];
    value: T;
    onChange?: (value: T) => void;
    /** Ganze Breite, Optionen gleich breit. */
    full?: boolean;
}): import("react").JSX.Element;
/** Tastenkürzel-Badge; Beschriftung passend zum System mit `kc()`. */
export declare function Kbd({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
/** Gestapelter Balken aus Abschnitten (Werte in Prozent der ganzen Breite). */
export declare function Progress({ sections, height, radius, track, style, }: {
    sections: {
        value: number;
        color: string;
        label?: string;
    }[];
    height?: number;
    radius?: number;
    track?: string;
    style?: CSSProperties;
}): import("react").JSX.Element;
