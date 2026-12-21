import { type ReactElement, type ReactNode } from 'react';
export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';
/**
 * Kurzer Hinweistext beim Überfahren oder Fokussieren. Das Kind muss ein Element sein,
 * das Maus- und Fokusereignisse weiterreicht (Schaltfläche, span). Der Text ersetzt kein
 * `aria-label`: Hilfstechnik liest den Tooltip nicht vor.
 */
export declare function Tooltip({ label, position, openDelay, children, }: {
    label: ReactNode;
    position?: TooltipPosition;
    openDelay?: number;
    children: ReactElement;
}): import("react").JSX.Element;
/**
 * Aufklappmenü an einer Schaltfläche. Inhalt aus `MenuItem`, `MenuLabel`, `MenuDivider`.
 * Schließt bei Klick auf einen Eintrag, Klick daneben und Esc.
 */
export declare function Menu({ label, width, align, title, header, children, }: {
    /** Beschriftung der auslösenden Schaltfläche. */
    label: ReactNode;
    width?: number;
    /** Bündig an der linken (`start`) oder rechten (`end`) Kante der Schaltfläche. */
    align?: 'start' | 'end';
    title?: string;
    /** In der Kopfzeile: Schaltfläche in Höhe und Aussehen eines `HeaderButton`. */
    header?: boolean;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function MenuItem({ children, onClick, disabled, active, tone, }: {
    children: ReactNode;
    onClick?: () => void;
    disabled?: boolean;
    /** Gerade gewählt (fett, hervorgehoben). */
    active?: boolean;
    /** `err` für zerstörende Einträge wie „Verwerfen“. */
    tone?: 'err';
}): import("react").JSX.Element;
export declare function MenuLabel({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export declare function MenuDivider(): import("react").JSX.Element;
/**
 * Seitenpanel, das rechts über der Arbeitsfläche liegt (ohne Abdunkelung, die Seite
 * bleibt bedienbar). Esc und × schließen. Inhalt scrollt im Panel.
 */
export declare function Drawer({ opened, onClose, title, width, closeLabel, top, children, }: {
    opened: boolean;
    onClose: () => void;
    title: ReactNode;
    width?: number;
    closeLabel?: string;
    /** Abstand nach oben, z. B. um die Kopfzeile frei zu lassen. */
    top?: number;
    children: ReactNode;
}): import("react").JSX.Element;
