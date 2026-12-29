## Project rules

- All editable site content lives in `src/config/site.ts` (contacts, links, image paths), `src/config/wines.ts` (wine list) and `src/i18n/translations.ts` (IT/EN/PL copy); components only read from them — so placeholders can be swapped without touching components.
- Images, logos, PDF and fonts are real files in `public/` or `@fontsource` packages, never CDN pointers or remote font links — the site must be exportable to independent hosting.
- Language (IT/EN/PL) is a client-side React context (`src/i18n/LanguageContext.tsx`), not separate per-language routes: the prerendered routes (`/`, `/privacy`, `/vini/<id>`) are shared by all languages.
- `GUIDA-CONTENUTI.md` maps every placeholder to its file; keep it in sync when moving content.
