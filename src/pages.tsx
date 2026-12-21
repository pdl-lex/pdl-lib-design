// Seiten, die in jedem Werkzeug gleich aussehen: Informationen (KONVENTIONEN §8) und
// API-Referenz (§19), dazu der Fuß der Navigation, über den man sie erreicht (§13).
import { useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { Icon, type IconName } from './icons.js'
import { Badge, Card, GhostButton, type Tone } from './ui.js'

export type PageLanguage = 'de' | 'en'

const TEXT = {
  de: {
    info: 'Informationen', about: 'Über dieses Werkzeug', version: 'Version', software: 'Genutzte Software',
    thanks: 'Wir danken den Autorinnen und Autoren der verwendeten Software, allen voran:',
    license: 'Lizenz',
    codeLicense: 'Quelltext und Dokumentation dieses Werkzeugs stehen unter',
    codeAt: 'Quelltext:',
    concept: 'Konzeption & Programmierung',
    project: 'Neue Potenziale für die Digitale Lexikographie des Deutschen',
    academy: 'Bayerische Akademie der Wissenschaften',
    storage: 'Gespeicherte Daten',
    imprint: 'Impressum und Datenschutz', imprintLink: 'Impressum der BAdW', privacyLink: 'Datenschutz der BAdW',
    summary: 'Kurzfassung', carrier: 'Träger', source: 'Quelltext',
    api: 'Schnittstelle', docs: 'Interaktive Dokumentation', schema: 'OpenAPI-Schema (JSON)',
    copy: 'In Zwischenablage kopieren',
  },
  en: {
    info: 'About', about: 'About this tool', version: 'Version', software: 'Software used',
    thanks: 'We thank the authors of the software used, above all:',
    license: 'Licence',
    codeLicense: 'Source code and documentation of this tool are available under',
    codeAt: 'Source code:',
    concept: 'Concept & programming',
    project: 'Neue Potenziale für die Digitale Lexikographie des Deutschen',
    academy: 'Bavarian Academy of Sciences and Humanities',
    storage: 'Stored data',
    imprint: 'Legal notice and privacy', imprintLink: 'Legal notice of the BAdW (in German)',
    privacyLink: 'Privacy policy of the BAdW (in German)',
    summary: 'Summary', carrier: 'Institution', source: 'Source code',
    api: 'Interface', docs: 'Interactive documentation', schema: 'OpenAPI schema (JSON)',
    copy: 'Copy to clipboard',
  },
} as const

// ── Rahmen ──────────────────────────────────────────────────────────────────

/**
 * Arbeitsfläche für Textseiten (Informationen, API-Referenz): Titelzeile mit Zusatz,
 * scrollbarer Inhalt, höchstens `maxWidth` breit. Liegt im Raster auf `main`.
 */
export function TextPage({ title, meta, maxWidth = 680, children }: {
  title: ReactNode; meta?: ReactNode; maxWidth?: number; children: ReactNode
}) {
  return (
    <main className="lt-scroll" style={{
      gridArea: 'main', minHeight: 0, minWidth: 0, overflowY: 'auto',
      background: 'var(--lt-bg-1)', padding: '18px 20px',
    }}>
      <div style={{ maxWidth, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', columnGap: 10, flexWrap: 'wrap' }}>
          <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>{title}</h2>
          {meta != null && (
            <span style={{
              fontSize: 11.5, color: 'var(--lt-fg-3)', fontFamily: 'var(--lt-font-mono)', overflowWrap: 'anywhere',
            }}>{meta}</span>
          )}
        </div>
        {children}
      </div>
    </main>
  )
}

// ── Informationen ───────────────────────────────────────────────────────────

const LICENSE_URL = 'https://creativecommons.org/licenses/by/4.0/'
const repoUrl = (repo: string) => `https://github.com/pdl-lex/${repo}`

/** Absatz ohne Außenabstand; den Abstand setzt der umgebende Abschnitt. */
export function InfoText({ children }: { children: ReactNode }) {
  return <p style={{ margin: 0 }}>{children}</p>
}

/** Externer Verweis in neuem Tab; ohne `children` steht die Adresse da. */
export function InfoLink({ href, children }: { href: string; children?: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" style={{ color: 'var(--lt-info)', overflowWrap: 'anywhere' }}>{children ?? href}</a>
  )
}

/** Abschnitt der Info-Seite: Karte mit Überschrift in Versalien. */
export function InfoSection({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <Card>
      <h3 className="lt-eyebrow" style={{ margin: '0 0 6px' }}>{title}</h3>
      <div style={{
        fontSize: 12.5, color: 'var(--lt-fg-2)', lineHeight: 1.6,
        display: 'flex', flexDirection: 'column', gap: 8,
      }}>{children}</div>
    </Card>
  )
}

/**
 * Inhalt der Seite „Informationen“ in der festen Reihenfolge: Über dieses Werkzeug (mit
 * Version) · eigene Abschnitte (`children`: Daten & Modelle, Literatur …) · Genutzte
 * Software · Lizenz · Konzeption & Programmierung · Gespeicherte Daten · Impressum und
 * Datenschutz. Rahmen und Titelzeile setzt das Tool.
 */
export function InfoPage({
  repo, version, about, children, software, license, storage, language = 'de',
}: {
  /** Name des GitHub-Repos unter pdl-lex, z. B. `pdl-lt-dictgraph`. */
  repo: string
  version: string
  about: ReactNode
  children?: ReactNode
  software: readonly { name: string; url: string }[]
  /** Lizenz der Daten und Modelle; die des Codes steht schon da. */
  license?: ReactNode
  /** Was Browser und Server speichern (Cookies, localStorage, Uploads). */
  storage: ReactNode
  language?: PageLanguage
}) {
  const t = TEXT[language]
  return (
    <div style={{ maxWidth: 680, display: 'flex', flexDirection: 'column', gap: 14 }}>
      <InfoSection title={t.about}>
        {about}
        <InfoText>{t.version} {version}</InfoText>
      </InfoSection>
      {children}
      <InfoSection title={t.software}>
        <InfoText>{t.thanks}</InfoText>
        {software.map((item) => (
          <InfoText key={item.name}>{item.name}: <InfoLink href={item.url} /></InfoText>
        ))}
      </InfoSection>
      <InfoSection title={t.license}>
        <InfoText>
          {t.codeLicense} <InfoLink href={LICENSE_URL}>CC BY 4.0</InfoLink>, © Wolfgang Huang, {t.academy}.
        </InfoText>
        {license}
        <InfoText>{t.codeAt} <InfoLink href={repoUrl(repo)} /></InfoText>
      </InfoSection>
      <InfoSection title={t.concept}>
        <InfoText>
          Wolfgang Huang<br />
          <InfoLink href="https://pdl.badw.de">{t.project}</InfoLink><br />
          {t.academy}
        </InfoText>
      </InfoSection>
      <InfoSection title={t.storage}>{storage}</InfoSection>
      <InfoSection title={t.imprint}>
        <InfoText><InfoLink href="https://badw.de/impressum">{t.imprintLink}</InfoLink></InfoText>
        <InfoText><InfoLink href="https://badw.de/datenschutz">{t.privacyLink}</InfoLink></InfoText>
      </InfoSection>
    </div>
  )
}

function FactCard({ title, facts }: { title: ReactNode; facts: readonly ReactNode[] }) {
  return (
    <Card style={{ flexShrink: 0 }}>
      <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 6 }}>{title}</div>
      <div style={{
        fontSize: 11.5, color: 'var(--lt-fg-3)', lineHeight: 1.7,
        fontFamily: 'var(--lt-font-mono)', overflowWrap: 'anywhere',
      }}>
        {facts.map((fact, index) => <div key={index}>{fact}</div>)}
      </div>
    </Card>
  )
}

/** Karte „Kurzfassung“ für die Parameter-Spalte neben der Info-Seite. */
export function InfoSummary({ repo, version, language = 'de' }: {
  repo: string; version: string; language?: PageLanguage
}) {
  const t = TEXT[language]
  return (
    <FactCard title={t.summary} facts={[
      `${t.version}: ${version}`,
      `${t.license}: CC BY 4.0`,
      `${t.carrier}: BAdW`,
      <>{t.source}: <InfoLink href={repoUrl(repo)}>{repo}</InfoLink></>,
    ]} />
  )
}

// ── API-Referenz ────────────────────────────────────────────────────────────

/** Karten für die Parameter-Spalte neben der API-Referenz: Eckdaten, Swagger UI, OpenAPI. */
export function ApiSummary({ base, facts, language = 'de' }: {
  /** Ursprung des Servers, ohne Pfad (`/docs` und `/openapi.json` hängen daran). */
  base: string
  facts: readonly ReactNode[]
  language?: PageLanguage
}) {
  const t = TEXT[language]
  const open = (path: string) => window.open(base + path, '_blank', 'noopener')
  return (
    <>
      <FactCard title={t.api} facts={facts} />
      <Card style={{ flexShrink: 0 }}>
        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8 }}>{t.docs}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <GhostButton icon="book" onClick={() => open('/docs')}>Swagger UI (/docs)</GhostButton>
          <GhostButton icon="file" onClick={() => open('/openapi.json')}>{t.schema}</GhostButton>
        </div>
      </Card>
    </>
  )
}

const METHOD_TONE = { GET: 'info', POST: 'primary', PUT: 'warn', DELETE: 'err' } as const satisfies Record<string, Tone>

/** Karte zu einem Endpunkt: Methode, Pfad, darunter Beschreibung und Beispiele. */
export function Endpoint({ method, path, children }: {
  method: keyof typeof METHOD_TONE; path: string; children: ReactNode
}) {
  return (
    <Card>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
        <Badge tone={METHOD_TONE[method]}>{method}</Badge>
        <code style={{
          fontFamily: 'var(--lt-font-mono)', fontSize: 12.5, fontWeight: 600,
          color: 'var(--lt-fg-1)', overflowWrap: 'anywhere',
        }}>{path}</code>
      </div>
      <div style={{
        display: 'flex', flexDirection: 'column', gap: 10,
        fontSize: 12.5, color: 'var(--lt-fg-2)', lineHeight: 1.55,
      }}>{children}</div>
    </Card>
  )
}

/** Quelltext-Beispiel mit Kopierknopf. */
export function CodeBlock({ label, code, language = 'de' }: {
  label?: ReactNode; code: string; language?: PageLanguage
}) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    // Ohne HTTPS gibt es keine Zwischenablage; dann bleibt das Häkchen aus.
    void navigator.clipboard?.writeText(code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1400)
    })
  }
  return (
    <div style={{ minWidth: 0 }}>
      {label != null && <div className="lt-eyebrow" style={{ margin: '0 0 4px' }}>{label}</div>}
      <div style={{ position: 'relative' }}>
        <pre style={{
          margin: 0, padding: '10px 38px 10px 12px', background: 'var(--lt-bg-2)',
          border: '1px solid var(--lt-line-1)', borderRadius: 'var(--lt-r-sm)',
          fontSize: 11.5, lineHeight: 1.55, fontFamily: 'var(--lt-font-mono)',
          color: 'var(--lt-fg-1)', overflowX: 'auto',
        }}>{code}</pre>
        <button type="button" onClick={copy} title={TEXT[language].copy} aria-label={TEXT[language].copy} style={{
          position: 'absolute', top: 6, right: 6, width: 24, height: 24, padding: 0,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          background: 'var(--lt-bg-0)', border: '1px solid var(--lt-line-1)',
          borderRadius: 'var(--lt-r-sm)', color: copied ? 'var(--lt-primary)' : 'var(--lt-fg-3)',
          cursor: 'pointer',
        }}>
          <Icon name={copied ? 'check' : 'copy'} size={11} />
        </button>
      </div>
    </div>
  )
}

// ── Fuß der Navigation ──────────────────────────────────────────────────────

export interface RailFootItem {
  icon: IconName
  label: string
  active: boolean
  /** Adresse der Ansicht (`routeHref`), damit „In neuem Tab öffnen“ geht. */
  href: string
  onSelect: () => void
}

/**
 * Unterster Block der Navigation, abgesetzt durch eine Linie. Reihenfolge der Einträge:
 * API-Referenz, Informationen, Einstellungen (was es nicht gibt, entfällt).
 */
export function RailFoot({ expanded, items, style }: {
  expanded: boolean; items: readonly RailFootItem[]; style?: CSSProperties
}) {
  const select = (item: RailFootItem) => (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    item.onSelect()
  }
  return (
    <div style={{
      flexShrink: 0, marginTop: 'auto', padding: 8, borderTop: '1px solid var(--lt-line-1)',
      display: 'flex', flexDirection: 'column', gap: 2, alignItems: expanded ? 'stretch' : 'center', ...style,
    }}>
      {items.map((item) => (
        <a
          key={item.href} href={item.href} onClick={select(item)}
          title={expanded ? undefined : item.label} aria-label={item.label}
          aria-current={item.active ? 'page' : undefined}
          style={{
            display: 'flex', alignItems: 'center', gap: 10, boxSizing: 'border-box',
            ...(expanded ? { padding: '7px 8px' } : { width: 40, height: 40, justifyContent: 'center' }),
            background: item.active ? 'var(--lt-primary-soft)' : 'transparent',
            border: `1px solid ${item.active ? 'var(--lt-primary-line)' : 'transparent'}`,
            borderRadius: 'var(--lt-r-md)', textDecoration: 'none', whiteSpace: 'nowrap',
            color: item.active ? 'var(--lt-primary)' : 'var(--lt-fg-2)',
            fontSize: 13, fontWeight: item.active ? 600 : 400,
          }}
        >
          <Icon name={item.icon} size={expanded ? 15 : 16} style={{ flexShrink: 0 }} />
          {expanded && <span>{item.label}</span>}
        </a>
      ))}
    </div>
  )
}
