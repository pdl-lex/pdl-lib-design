import { type CSSProperties, type ReactNode } from 'react';
import { Icon } from './icons.js';
import type { PanelSide } from './PinnablePanel.js';
export interface AppHeaderLabels {
    /** Platzhalter der Befehlspalette, voll und gekürzt. */
    palette?: string;
    paletteShort?: string;
    /** Gruppe und Titel der Anordnungs-Chips. */
    arrangement?: string;
    left?: string;
    right?: string;
    bottom?: string;
    /** Titel des Hell/Dunkel-Knopfs, je nach Ziel. */
    toLight?: string;
    toDark?: string;
}
/** Quadratischer Knopf mit Rand für die rechte Gruppe (Hell/Dunkel, Abmelden …). */
export declare const squareBtn: CSSProperties;
/** Knopf mit Text für die rechte Gruppe, 28 px hoch wie die Pill (`HeaderButton`, `<Menu header>`). */
export declare const headerBtn: CSSProperties;
export declare function AppHeader({ brand, brandShort, crumbs, onOpenPalette, tools, arrangement, onArrangement, theme, onToggleTheme, actions, end, labels, gridArea, style, }: {
    /** Marke links neben dem Logo; bei Platzmangel `brandShort`. */
    brand?: string;
    brandShort?: string;
    /** Pfad nach der Marke, z. B. ['Wörterbuchkonsistenzprüfung', 'Bedeutungsnummerierung']. */
    crumbs: (string | null | undefined | false)[];
    /** Bedienelemente der Ansicht (z. B. `<Menu header label="Export">`), gleich nach der Pill. */
    tools?: ReactNode;
    /** Ohne: keine Pill. */
    onOpenPalette?: () => void;
    /** Ohne `onArrangement`: kein Anordnungsschalter. */
    arrangement?: PanelSide;
    onArrangement?: (side: PanelSide) => void;
    theme: 'light' | 'dark';
    onToggleTheme: () => void;
    /** Weitere Knöpfe des Tools (Sprache, Login …), zwischen Anordnung und Hell/Dunkel. */
    actions?: ReactNode;
    /** Ganz rechts, nach Hell/Dunkel: Anmelden bzw. Benutzer und Abmelden. */
    end?: ReactNode;
    labels?: AppHeaderLabels;
    gridArea?: string;
    style?: CSSProperties;
}): import("react").JSX.Element;
/**
 * Knopf mit Icon und kurzem Text für die rechte Gruppe des Headers, z. B. „Login“
 * oder der Benutzername. Nur Icon: ein `<button>` mit `style={squareBtn}`.
 */
export declare function HeaderButton({ icon, children, onClick, title }: {
    icon?: Parameters<typeof Icon>[0]['name'];
    children: ReactNode;
    onClick?: () => void;
    title?: string;
}): import("react").JSX.Element;
