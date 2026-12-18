import { type CSSProperties, type ReactNode } from 'react';
/** Gemerkter Pin-Zustand (localStorage), Standard: angepinnt. Schlüssel mit Tool-Präfix, z. B. `dictgraph.panePinned` (KONVENTIONEN §7). */
export declare function usePinned(key: string, initial?: boolean): [boolean, () => void, (v: boolean) => void];
export type PanelSide = 'left' | 'right' | 'bottom';
export declare function PinnablePanel({ pinned, side, size, collapsedSize, gridArea, as, collapsedLabel, style, innerStyle, className, 'aria-label': ariaLabel, children, }: {
    pinned: boolean;
    /** Wo das Panel steht; bestimmt Richtung des Overlays und die Trennlinie. */
    side?: PanelSide;
    /** Breite (left/right) bzw. Höhe (bottom) des Overlays, in px. */
    size: number;
    /** Breite bzw. Höhe der eingeklappten Leiste, in px. */
    collapsedSize?: number;
    gridArea?: string;
    as?: 'aside' | 'nav' | 'div';
    /** Text für die eingeklappte Leiste (senkrecht bei left/right). Ohne: children(false). */
    collapsedLabel?: string;
    style?: CSSProperties;
    innerStyle?: CSSProperties;
    className?: string;
    /** Beschriftung für Hilfstechnik, z. B. „Werkzeuge“ an der Rail. */
    'aria-label'?: string;
    children: (expanded: boolean) => ReactNode;
}): import("react").JSX.Element;
