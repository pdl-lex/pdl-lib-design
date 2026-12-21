/** Ansichts-Id → Pfad ohne führenden Schrägstrich. Als Konstante anlegen, nicht je Render neu. */
export type RouteMap<T extends string> = Readonly<Record<T, string>>;
/** Ansicht zur aktuellen Adresse; `null` bei `/` und unbekannten Pfaden. */
export declare function routeFromPath<T extends string>(routes: RouteMap<T>): T | null;
/** Verweisziel einer Ansicht, mit der aktuellen Abfrage (Sprache usw.). */
export declare function routeHref(path: string): string;
/** Adresse einer Ansicht in den Verlauf schreiben, die Abfrage bleibt. Schon dort: nichts. */
export declare function pushRoute(path: string): void;
/**
 * Aktive Ansicht ⇄ Adresse. `/` und unbekannte Pfade zeigen `start` und bekommen
 * dessen Adresse, ohne einen Eintrag im Verlauf zu hinterlassen. `onChange` läuft bei
 * jedem Wechsel, auch über Zurück/Vor.
 */
export declare function useToolRoute<T extends string>(routes: RouteMap<T>, start: NoInfer<T>, onChange?: (id: T) => void): [T, (id: T) => void];
/** Parameter der Adresse setzen (`null` entfernt ihn), ohne Eintrag im Verlauf. */
export declare function setUrlParam(name: string, value: string | null): void;
/**
 * Sprache der Oberfläche: `?lang=` in der Adresse geht vor der gemerkten Einstellung
 * (`storageKey`), diese vor `fallback`. Ein Verweis mit `?lang=` ändert die gemerkte
 * Einstellung nicht, erst die Wahl in der Oberfläche; sie schreibt auch die Adresse um.
 * Setzt `<html lang>`.
 */
export declare function useLanguage<L extends string>(storageKey: string, languages: readonly L[], fallback: L): [L, (language: L) => void];
