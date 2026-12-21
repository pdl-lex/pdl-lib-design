// Adressen und Sprachparameter für Werkzeuge ohne eigene Router-Bibliothek
// (KONVENTIONEN §18). Jede Ansicht aus dem Menü hat eine eigene Adresse, z. B. /daten;
// die Abfrage (`?lang=en`, `?graph=…`) bleibt beim Wechsel der Ansicht stehen.
//
// Der Server muss unbekannte Pfade ohne Dateiendung mit index.html beantworten,
// sonst endet ein Neuladen im 404.
import { useCallback, useEffect, useRef, useState } from 'react'

/** Ansichts-Id → Pfad ohne führenden Schrägstrich. Als Konstante anlegen, nicht je Render neu. */
export type RouteMap<T extends string> = Readonly<Record<T, string>>

const trim = (path: string) => path.replace(/^\/+|\/+$/g, '')

/** Ansicht zur aktuellen Adresse; `null` bei `/` und unbekannten Pfaden. */
export function routeFromPath<T extends string>(routes: RouteMap<T>): T | null {
  if (typeof window === 'undefined') return null   // ohne Browser (Tests)
  const path = trim(window.location.pathname)
  return (Object.keys(routes) as T[]).find((id) => routes[id] === path) ?? null
}

/** Verweisziel einer Ansicht, mit der aktuellen Abfrage (Sprache usw.). */
export function routeHref(path: string): string {
  return `/${path}${window.location.search}`
}

/** Adresse einer Ansicht in den Verlauf schreiben, die Abfrage bleibt. Schon dort: nichts. */
export function pushRoute(path: string) {
  if (trim(window.location.pathname) !== path) window.history.pushState(null, '', routeHref(path))
}

/**
 * Aktive Ansicht ⇄ Adresse. `/` und unbekannte Pfade zeigen `start` und bekommen
 * dessen Adresse, ohne einen Eintrag im Verlauf zu hinterlassen. `onChange` läuft bei
 * jedem Wechsel, auch über Zurück/Vor.
 */
export function useToolRoute<T extends string>(
  routes: RouteMap<T>, start: NoInfer<T>, onChange?: (id: T) => void,
): [T, (id: T) => void] {
  const [active, setActive] = useState<T>(() => routeFromPath(routes) ?? start)
  const changed = useRef(onChange)
  useEffect(() => { changed.current = onChange })

  useEffect(() => {
    if (routeFromPath(routes) == null) {
      window.history.replaceState(null, '', routeHref(routes[start]) + window.location.hash)
    }
    const onPop = () => {
      const id = routeFromPath(routes) ?? start
      setActive(id)
      changed.current?.(id)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [routes, start])

  const go = useCallback((id: T) => {
    pushRoute(routes[id])
    setActive(id)
    changed.current?.(id)
  }, [routes])

  return [active, go]
}

/** Parameter der Adresse setzen (`null` entfernt ihn), ohne Eintrag im Verlauf. */
export function setUrlParam(name: string, value: string | null) {
  const url = new URL(window.location.href)
  if (url.searchParams.get(name) === value) return
  if (value == null) url.searchParams.delete(name)
  else url.searchParams.set(name, value)
  window.history.replaceState(window.history.state, '', url)
}

const langParam = () => new URLSearchParams(window.location.search).get('lang')

const pick = <L extends string>(value: string | null, allowed: readonly L[]): L | null =>
  allowed.find((item) => item === value) ?? null

/**
 * Sprache der Oberfläche: `?lang=` in der Adresse geht vor der gemerkten Einstellung
 * (`storageKey`), diese vor `fallback`. Ein Verweis mit `?lang=` ändert die gemerkte
 * Einstellung nicht, erst die Wahl in der Oberfläche; sie schreibt auch die Adresse um.
 * Setzt `<html lang>`.
 */
export function useLanguage<L extends string>(
  storageKey: string, languages: readonly L[], fallback: L,
): [L, (language: L) => void] {
  const [language, setState] = useState<L>(() => {
    const param = pick(langParam(), languages)
    if (param) return param
    try {
      return pick(localStorage.getItem(storageKey), languages) ?? fallback
    } catch {
      return fallback   // privates Fenster
    }
  })
  const allowed = useRef(languages)

  useEffect(() => { document.documentElement.lang = language }, [language])

  useEffect(() => {
    const onPop = () => {
      const next = pick(langParam(), allowed.current)
      if (next) setState(next)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const setLanguage = useCallback((next: L) => {
    setState(next)
    setUrlParam('lang', next)
    try { localStorage.setItem(storageKey, next) } catch { /* privates Fenster */ }
  }, [storageKey])

  return [language, setLanguage]
}
