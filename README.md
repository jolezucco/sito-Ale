# Carcioffi — sito vini e spumanti

Sito vetrina della cantina Carcioffi: selezione vini, etichette personalizzate,
contatti e schede vino. Realizzato con **TanStack Start + React 19 + Vite +
Tailwind CSS v4**, generato come sito completamente statico e pubblicato su
**Cloudflare Pages**.

## Sviluppo

Serve Node.js 22 o superiore.

```sh
npm install
npm run dev
```

Il dev server parte su `http://localhost:8080` (o sulla prima porta libera).

## Build e deploy su Cloudflare Pages

```sh
npm run build
```

La build genera in `dist/client` un sito statico senza Worker, funzioni
serverless né fallback SPA:

- 10 pagine HTML prerenderizzate: `/`, `/privacy` e le 8 schede vino con
  dettaglio (`/vini/<id>`)
- `404.html` dedicato, servito da Cloudflare Pages con status HTTP 404 per gli
  URL inesistenti
- asset compilati (JS, CSS, font) e file pubblici (immagini, PDF, `robots.txt`,
  favicon)

Configurazione del progetto in Cloudflare Pages (dashboard, *Settings → Build*):

| Impostazione | Valore |
| --- | --- |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `dist/client` |
| Root directory | radice del repository (vuota) |
| Variabili d'ambiente | `NODE_VERSION=22` (nessun'altra variabile richiesta) |

`NODE_VERSION=22` è consigliata per allineare la build a `engines.node`; non
servono chiavi API, secret o variabili lato browser.

In alternativa, da terminale dopo `npm run build`:

```sh
npx wrangler pages deploy dist/client --project-name=<nome-progetto>
```

Ogni push su `main` crea un deploy di produzione; le altre branche generano
anteprime.

## Contenuti

Tutti i testi e le immagini modificabili stanno in tre file:

- `src/config/site.ts` — contatti, link, loghi e percorsi immagini
- `src/config/wines.ts` — elenco vini, dettagli e schede PDF
- `src/i18n/translations.ts` — testi IT/EN/PL

`GUIDA-CONTENUTI.md` mappa ogni segnaposto al file da modificare.

## Comandi utili

```sh
npm run dev      # sviluppo
npm run build    # build statica di produzione (dist/client)
npm run preview  # anteprima locale della build
npm test         # test Vitest
npm run lint     # ESLint
npm run format   # Prettier
```
