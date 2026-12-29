/**
 * ============================================================
 *  CONFIGURAZIONE CENTRALE DEL SITO — modifica qui i placeholder
 * ============================================================
 * Tutti i contatti, i link e le immagini principali sono qui.
 * Le immagini stanno nella cartella /public: puoi sostituire il file
 * mantenendo lo stesso nome, oppure cambiare il percorso qui sotto.
 */

export const site = {
  brandName: "Carcioffi",

  /** LOGO CARCIOFFI (rotondo, header) — public/images/loghi/logo-carcioffi.png */
  logoMain: "/images/loghi/logo-carcioffi.png",
  /** LOGO CARCIOFFI nel footer (sfondo scuro) — stesso logo rotondo */
  logoMainOnDark: "/images/loghi/logo-carcioffi.png",
  /** LOGO COMODA BIKE — public/images/loghi/logo-comoda-bike.png */
  logoSecondary: "/images/loghi/logo-comoda-bike.png",
  /** LINK DEL LOGO COMODA BIKE */
  logoSecondaryUrl: "https://www.lacomodabike2.it/",

  /** IMMAGINE DELLA VIGNA (hero) — versione desktop e versione verticale per smartphone */
  heroImage: "/images/hero-vigna.webp",
  heroImageMobile: "/images/hero-vigna-mobile.webp",

  /** FOTO DI SFONDO DEI CONTATTI */
  contactImage: "/images/contatti-sfondo.webp",

  /** FOTO DELLE ETICHETTE PERSONALIZZATE — collage su fondo verde */
  labelsImage: "/images/etichette/etichette-personalizzate.webp",

  /** CATALOGO PDF — sostituisci public/catalogo/catalogo-vini.pdf */
  catalogPdf: "/catalogo/catalogo-vini.pdf",

  contacts: {
    /** NUMERO WHATSAPP — solo cifre con prefisso internazionale, senza "+" né spazi */
    whatsappNumber: "393205625491",
    /** Numero come viene mostrato sul sito */
    whatsappDisplay: "+39 320 562 5491",
    /** Telefono mostrato nel footer */
    phoneDisplay: "+39 320 562 5491",
    phoneHref: "tel:+393205625491",
    /** EMAIL */
    email: "aziendacarcioffi@gmail.com",
    /** INSTAGRAM — nome utente e link al profilo */
    instagramHandle: "@carcioffitaly_",
    instagramUrl: "https://www.instagram.com/carcioffitaly_",
    /** INDIRIZZO */
    address: "Località Mangiavacca 1, 29010 Vernasca (PC), Italia",
    /** LINK GOOGLE MAPS (pulsante "Apri in Google Maps") */
    googleMapsUrl: "https://maps.app.goo.gl/cERcLaQiUpuSKrGL7",
    /** MAPPA INCORPORATA — da Google Maps: Condividi → Incorpora una mappa → copia solo l'URL "src" */
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Azienda%20Agricola%20Carcioffi%2C%20Localit%C3%A0%20Mangiavacca%201%2C%2029010%20Vernasca%20PC&output=embed",
  },

  legal: {
    vatNumber: "P.IVA 01803970332",
    /** Pagina unica "Privacy e Cookie" (rotta /privacy) con le due sezioni */
    privacyPage: "/privacy",
    privacyHash: "privacy",
    cookieHash: "cookie",
  },
} as const;

/** Link WhatsApp con messaggio precompilato, codificato correttamente */
export function whatsappLink(message: string): string {
  return `https://wa.me/${site.contacts.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
