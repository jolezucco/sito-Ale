# Carcioffi — sito vini e spumanti

Sito vetrina della cantina Carcioffi: selezione vini, etichette personalizzate,
contatti e schede vino. Realizzato con **TanStack Start + React 19 + Vite +
Tailwind CSS v4**, compilato con **Nitro** per il deploy su **Vercel**.

## Sviluppo

Serve Node.js 22 o superiore.

```sh
npm install
npm run dev
```

Il dev server parte su `http://localhost:8080` (o sulla prima porta libera).

## Build e deploy su Vercel

```sh
npm run build
```

La build genera `.vercel/output` (Build Output API v3), pronto per Vercel.

1. Importa il repository GitHub in [Vercel](https://vercel.com/new).
2. Vercel rileva **TanStack Start** e usa `npm run build`.
3. Node.js: **22.x** (già dichiarato in `engines`).
4. Nessuna variabile d'ambiente è necessaria.

In alternativa, da terminale:

```sh
npx vercel deploy --prebuilt
```

Ogni push su `main` crea un deploy di produzione; le altre branche generano
anteprime.

## Contenuti

Tutti i testi e le immagini modificabili stanno in tre file:

- `src/config/site.ts` — contatti, link, loghi e percorsi immagini
- `src/config/wines.ts` — elenco vini, dettagli e schede PDF
- `src/i18n/translations.ts` — testi IT/EN

`GUIDA-CONTENUTI.md` mappa ogni segnaposto al file da modificare.

## Comandi utili

```sh
npm run dev      # sviluppo
npm run build    # build di produzione (.vercel/output)
npm run preview  # anteprima della build
npm test         # test Vitest
npm run lint     # ESLint
npm run format   # Prettier
```
