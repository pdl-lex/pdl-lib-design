// Nur für den Paket-Build: Vite stellt import.meta.env im Tool bereit.
interface ImportMeta { readonly env: { readonly BASE_URL: string } }
