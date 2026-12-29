# Guida: dove sostituire i contenuti segnaposto

| Cosa                                                          | Dove                                                                                                                                                                     |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Logo Carcioffi (header e footer)                              | `public/images/loghi/logo-carcioffi.png`                                                                                                                                 |
| Logo Comoda Bike                                              | `public/images/loghi/logo-comoda-bike.png`                                                                                                                               |
| Link del logo Comoda Bike                                    | `src/config/site.ts` → `logoSecondaryUrl`                                                                                                                                |
| Immagine della vigna                                          | `public/images/hero-vigna.webp` (desktop) e `public/images/hero-vigna-mobile.webp` (smartphone, verticale)                                                               |
| Testo della sezione "La cantina"                              | `src/i18n/translations.ts` → `about.title` e `about.body` (IT, EN e PL)                                                                                                    |
| Bandiere del selettore lingua                                 | `public/images/bandiere/` → `it.svg`, `gb.svg`, `pl.svg`                                                                                                                   |
| Immagini delle 8 bottiglie                                    | `public/images/bottiglie/` + percorso `image` di ogni vino in `src/config/wines.ts`                                                                                      |
| Nomi/tipologie dei vini                                       | `src/config/wines.ts`                                                                                                                                                    |
| Foto dei tipi di etichette (sezione etichette personalizzate) | `src/config/site.ts` → `labelsImage` + file `public/images/etichette/etichette-personalizzate.webp` — la cornice CSS in `CustomLabels.tsx` usa lo stesso verde dello sfondo della foto (`#507501`)                                                       |
| Testi sezione etichette personalizzate                        | `src/i18n/translations.ts` → `labels` (IT, EN e PL)                                                                                                                      |
| Foto di sfondo dei contatti                                   | `public/images/contatti-sfondo.webp`                                                                                                                                     |
| Catalogo PDF                                                  | `public/catalogo/catalogo-vini.pdf`                                                                                                                                      |
| Schede tecniche PDF dei vini (opzionali)                      | `public/schede/scheda-<id>.pdf` + `techSheetPdf` in `src/config/wines.ts` (se assente, il pulsante resta inattivo)                                                       |
| Numero WhatsApp                                               | `src/config/site.ts` → `whatsappNumber` e `whatsappDisplay`                                                                                                              |
| Email                                                         | `src/config/site.ts` → `email`                                                                                                                                           |
| Instagram                                                     | `src/config/site.ts` → `instagramHandle` e `instagramUrl`                                                                                                                |
| Indirizzo                                                     | `src/config/site.ts` → `address`                                                                                                                                         |
| Link Google Maps                                              | `src/config/site.ts` → `googleMapsUrl` (pulsante) e `googleMapsEmbedUrl` (mappa); testi di pulsante e avviso in `src/i18n/translations.ts` → `contact.mapTitle`, `mapShow`, `mapConsent` (IT, EN e PL) |
| Privacy e Cookie: testi, meta SEO, tabella cookie e link       | `src/i18n/translations.ts` → `legalPage` (IT, EN e PL); i link nei testi si scrivono come `[etichetta](https://...)` o `[etichetta](mailto:...)`                                                      |
| Privacy e Cookie: percorso della pagina e ancore           | `src/config/site.ts` → `legal` (`privacyPage`, `privacyHash`, `cookieHash`)                                                                                               |
| Partita IVA                                                 | `src/config/site.ts` → `legal.vatNumber`                                                                                                                                  |
| Favicon                                                       | `public/favicon.ico`, `public/favicon-16x16.png`, `public/favicon-32x32.png`, `public/apple-touch-icon.png` (generati dal logo `public/images/loghi/logo-carcioffi.png`) |
| Tutti gli altri testi (IT/EN/PL)                             | `src/i18n/translations.ts`                                                                                                                                               |

Sostituendo un file con lo **stesso nome** non serve toccare il codice.

## Card dei vini

Le card della home usano un unico stile (`LinoCard` in `src/components/site/WineCard.tsx`).
Per cambiarne l'aspetto si modifica quel componente: non ci sono più varianti multiple.
