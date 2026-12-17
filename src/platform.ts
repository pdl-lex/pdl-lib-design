// Plattformabhängige Tastenkürzel-Beschriftung.

export const IS_MAC = typeof navigator !== 'undefined'
  && /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent || '')

/** Tastenkürzel passend zum Betriebssystem, z. B. „Strg+K“ bzw. „⌘K“. */
export function kc(key: string): string {
  return IS_MAC ? `⌘${key}` : `Strg+${key}`
}
