import { type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { type IconName } from './icons.js';
import type { PanelSide } from './PinnablePanel.js';
export interface PaletteCommand {
    /** Überschrift der Gruppe, z. B. „Module“, „Aktionen“, „Ansicht“. */
    group: string;
    label: string;
    /** Name aus `ICONS` oder direkt ein Lucide-Icon. */
    icon?: IconName | LucideIcon;
    /** Rechts als Tastenkürzel-Badge, z. B. `kc('↵')`, eine Zahl oder „✓“ für den aktuellen Zustand. */
    hint?: ReactNode;
    /** Zusätzliche Suchbegriffe, die nicht angezeigt werden. */
    keywords?: string;
    run: () => void;
}
export interface CommandPaletteLabels {
    /** Platzhalter im Suchfeld. */
    placeholder?: string;
    /** Text bei leerem Ergebnis; `{q}` wird durch die Eingabe ersetzt. */
    empty?: string;
    /** Name des Dialogs für Screenreader. */
    dialog?: string;
    /** Fußzeile: Legende der Tasten. */
    navigate?: string;
    execute?: string;
}
export declare function CommandPalette({ commands, onClose, labels }: {
    commands: PaletteCommand[];
    onClose: () => void;
    labels?: CommandPaletteLabels;
}): import("react").JSX.Element;
/** Öffnet bzw. schließt die Palette mit Strg+K (macOS: ⌘K), auch aus Eingabefeldern heraus. */
export declare function usePaletteHotkey(toggle: () => void, enabled?: boolean): void;
export interface WorkbenchCommandLabels {
    group?: string;
    left?: string;
    right?: string;
    bottom?: string;
    pinRail?: string;
    unpinRail?: string;
    pinPane?: string;
    unpinPane?: string;
    toLight?: string;
    toDark?: string;
}
/**
 * Die Befehle, die jedes Workbench-Tool hat: Anordnung (die aktuelle mit ✓), Navigation und
 * Parameter-Spalte anheften/lösen, Hell/Dunkel. Was fehlt (z. B. keine Parameter-Spalte), wird
 * weggelassen. Texte wie im `AppHeader`; für andere Sprachen `labels` übergeben.
 */
export declare function workbenchCommands(o: {
    arrangement?: PanelSide;
    onArrangement?: (side: PanelSide) => void;
    railPinned?: boolean;
    onToggleRail?: () => void;
    panePinned?: boolean;
    onTogglePane?: () => void;
    theme?: 'light' | 'dark';
    onToggleTheme?: () => void;
    labels?: WorkbenchCommandLabels;
}): PaletteCommand[];
