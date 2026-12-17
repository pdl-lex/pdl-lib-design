import { type CSSProperties, type KeyboardEvent, type MouseEvent, type ReactNode, type Ref } from 'react';
import type { LucideIcon } from 'lucide-react';
import { type IconName } from './icons.js';
export declare const cardStyle: CSSProperties;
export declare const inputStyle: CSSProperties;
export declare function Card({ children, style, className, }: {
    children: ReactNode;
    style?: CSSProperties;
    className?: string;
}): import("react").JSX.Element;
/** Fläche mit Kopfzeile (Titel, Abzeichen, Aktionen) und optionaler Fußzeile. */
export declare function Panel({ title, badge, actions, children, footer, style, }: {
    title: ReactNode;
    badge?: ReactNode;
    actions?: ReactNode;
    children: ReactNode;
    footer?: ReactNode;
    style?: CSSProperties;
}): import("react").JSX.Element;
/**
 * Aufklappbare Sektion mit Kopfzeile, Chevron und Mono-Abzeichen (Handoff §3).
 * Ohne `open` merkt sie sich den Zustand selbst (Start: `defaultOpen`); mit `open`
 * und `onToggle` steuert das Tool.
 */
export declare function SectionFold({ title, badge, icon, defaultOpen, open: openProp, onToggle, children, }: {
    title: ReactNode;
    badge?: ReactNode;
    icon?: IconName;
    defaultOpen?: boolean;
    open?: boolean;
    onToggle?: () => void;
    children: ReactNode;
}): import("react").JSX.Element;
export interface ButtonProps {
    children?: ReactNode;
    /** Handoff-Name oder lucide-Icon. */
    icon?: IconName | LucideIcon;
    /**
     * `md` (32 px) für Hauptaktionen und Formulare, `sm` (26 px) für kleine Aktionen im
     * Fließtext, in Karten- und Tabellenzeilen („als Basis“, „übernehmen“, „alle“).
     */
    size?: 'md' | 'sm';
    /** Bekommt das Ereignis, z. B. für `stopPropagation` in einer klickbaren Karte. */
    onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
    disabled?: boolean;
    /** Volle Breite. */
    full?: boolean;
    /** Tastenkürzel, als Badge rechts (nur PrimaryButton). */
    kbd?: string;
    /** Hervorgehoben, z. B. ein gerade aktiver Filter (nur GhostButton). */
    active?: boolean;
    title?: string;
    type?: 'button' | 'submit';
    style?: CSSProperties;
}
export declare function PrimaryButton({ children, icon, onClick, disabled, full, kbd, title, type, size, style }: ButtonProps): import("react").JSX.Element;
/** Nebenaktion: weiß mit Rand. Klein (`size="sm"`) für Aktionen im Text oder in Zeilen. */
export declare function GhostButton({ children, icon, onClick, disabled, full, active, title, type, size, style }: ButtonProps): import("react").JSX.Element;
/**
 * Quadratische Schaltfläche nur mit Icon; `title` dient zugleich als aria-label.
 * Icon per Handoff-Name (`name`) oder direkt als lucide-Icon (`icon`).
 */
export declare function IconButton({ name, icon, onClick, title, size, active, disabled, tone, }: {
    name?: IconName;
    icon?: LucideIcon;
    onClick?: () => void;
    title?: string;
    size?: number;
    active?: boolean;
    disabled?: boolean;
    tone?: 'err';
}): import("react").JSX.Element;
/**
 * Beschriftetes Feld. Standard ist ein `<label>` um das Eingabeelement. Für Gruppen
 * aus Schaltflächen (z. B. `Segmented`) `group` setzen: Ein `<label>` würde sonst
 * beim Klick auf die Beschriftung die erste Schaltfläche auslösen.
 */
export declare function Field({ label, hint, group, children, }: {
    label: ReactNode;
    hint?: ReactNode;
    group?: boolean;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function TextInput({ value, onChange, placeholder, type, mono, onEnter, onKeyDown, style, inputRef, }: {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    type?: string;
    /** Monospace, z. B. für Kennungen. */
    mono?: boolean;
    /** Bei Enter auslösen, z. B. Suche starten. */
    onEnter?: () => void;
    onKeyDown?: (e: KeyboardEvent<HTMLInputElement>) => void;
    style?: CSSProperties;
    inputRef?: Ref<HTMLInputElement>;
}): import("react").JSX.Element;
/** Mehrzeiliges Textfeld. Mit `autosize` wächst es mit dem Inhalt (ab `minRows` Zeilen). */
export declare function TextArea({ value, onChange, placeholder, minRows, autosize, mono, style, }: {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    minRows?: number;
    autosize?: boolean;
    mono?: boolean;
    style?: CSSProperties;
}): import("react").JSX.Element;
type NumberInputBase = {
    min?: number;
    max?: number;
    step?: number;
    placeholder?: string;
    /** Monospace, z. B. für Seitenzahlen und Messwerte. */
    mono?: boolean;
    style?: CSSProperties;
};
/**
 * Zahlenfeld. Standard: immer eine Zahl, Werte außerhalb von min/max werden sofort begrenzt.
 * Mit `nullable` darf das Feld leer sein (`null`, z. B. „auto“ im Platzhalter); begrenzt wird
 * dann erst beim Verlassen, damit sich Werte wie „0,5“ eintippen lassen.
 */
export declare function NumberInput(props: NumberInputBase & ({
    nullable?: false;
    value: number;
    onChange: (v: number) => void;
} | {
    nullable: true;
    value: number | null;
    onChange: (v: number | null) => void;
})): import("react").JSX.Element;
export declare function Select<T extends string>({ value, onChange, options, style, }: {
    value: T;
    onChange: (value: T) => void;
    options: readonly {
        value: T;
        label: string;
    }[];
    style?: CSSProperties;
}): import("react").JSX.Element;
/** Schalter 26×14 mit 12er-Knopf, wie im Handoff beschrieben; `hint` steht grau darunter. */
export declare function Toggle({ checked, onChange, label, hint, disabled, }: {
    checked: boolean;
    onChange: (value: boolean) => void;
    label: string;
    hint?: ReactNode;
    disabled?: boolean;
}): import("react").JSX.Element;
/**
 * Kontrollkästchen, optional mit Farbfeld (`swatch`) und Anzahl rechts. Bei mehrzeiligen
 * Beschriftungen `align="start"`: das Kästchen steht dann an der ersten Zeile.
 */
export declare function Checkbox({ checked, onChange, label, swatch, count, disabled, align, }: {
    checked: boolean;
    onChange: (v: boolean) => void;
    label: ReactNode;
    swatch?: string;
    count?: ReactNode;
    disabled?: boolean;
    align?: 'center' | 'start';
}): import("react").JSX.Element;
export declare function RangeSlider({ value, min, max, step, onChange, label, marks, }: {
    value: number;
    min: number;
    max: number;
    step?: number;
    onChange: (value: number) => void;
    label?: string;
    /** Beschriftete Marken unter dem Regler. */
    marks?: number[];
}): import("react").JSX.Element;
export declare function MonoBadge({ children, title }: {
    children: ReactNode;
    title?: string;
}): import("react").JSX.Element;
export type Tone = 'primary' | 'info' | 'warn' | 'err' | 'neutral';
export declare function Badge({ children, tone }: {
    children: ReactNode;
    tone?: Tone;
}): import("react").JSX.Element;
/** Pille, mit `onRemove` als Schaltfläche mit ×: im Handoff die Darstellung gewählter Tags. */
export declare function Pill({ children, tone, onRemove, title, count, }: {
    children: ReactNode;
    tone?: 'primary' | 'err' | 'neutral';
    onRemove?: () => void;
    title?: string;
    count?: ReactNode;
}): import("react").JSX.Element;
export declare function Callout({ children, tone, icon, }: {
    children: ReactNode;
    tone?: Tone;
    icon?: IconName;
}): import("react").JSX.Element;
export declare function Eyebrow({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
/** Platzhalter für eine leere Fläche, mittig, mit optionalem Icon. */
export declare function EmptyState({ icon, children }: {
    icon?: IconName;
    children: ReactNode;
}): import("react").JSX.Element;
/** Modaler Dialog. Esc und Klick auf den Hintergrund schließen. */
export declare function Dialog({ title, icon, onClose, children, width, closeLabel, }: {
    title: string;
    icon?: IconName;
    onClose: () => void;
    children: ReactNode;
    width?: number;
    /** Tooltip und aria-label der ×-Schaltfläche. */
    closeLabel?: string;
}): import("react").JSX.Element;
/**
 * Versteckter Datei-Eingang plus auslösende Schaltfläche. `onPick` bekommt immer
 * eine Liste; mit `multiple` oder `directory` auch mehrere Dateien.
 */
export declare function FilePicker({ label, icon, accept, multiple, directory, disabled, onPick, full, primary, }: {
    label: string;
    icon?: IconName;
    accept?: string;
    multiple?: boolean;
    /** Ganzen Ordner wählen (webkitdirectory). */
    directory?: boolean;
    disabled?: boolean;
    onPick: (files: File[]) => void;
    full?: boolean;
    /** Als PrimaryButton statt GhostButton. */
    primary?: boolean;
}): import("react").JSX.Element;
export {};
