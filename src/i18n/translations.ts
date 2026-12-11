/**
 * ============================================================
 *  TESTI DEL SITO (IT / EN / PL)
 * ============================================================
 * Qui trovi tutti i testi visibili. Modifica le stringhe mantenendo le chiavi.
 * Il "TESTO FORNITO DA ALE" va in about.title e about.body.
 * Il blocco `pl` è una prima stesura da far revisionare prima della pubblicazione.
 */

/** Unica fonte delle lingue disponibili: usata da tipo, context e selettore. */
export const LANGS = ["it", "en", "pl"] as const;

export type Lang = (typeof LANGS)[number];

export const translations = {
  it: {
    langLabel: "Seleziona la lingua",
    tagline: "Vini e spumanti",
    secondaryLogoLabel: "Comoda Bike",
    hero: {
      eyebrow: "Carcioffi · Vendita vini",
      title: "Vini autentici del territorio",
      cta: "Scopri i nostri vini",
      scrollHint: "Scorri verso il basso",
      scrollLabel: "Scorri",
      imageAlt: "Filari di vigna sulle colline, con la casa dell’azienda sullo sfondo",
    },
    about: {
      title: "La cantina",
      body: "Siamo una piccola realtà a conduzione familiare, dove il legame con il territorio si traduce in vini genuini, onesti e dal prezzo accessibile. Produciamo prevalentemente spumanti e frizzanti dal carattere artigianale: grazie a un uso minimo di solfiti, le nostre bottiglie non cercano il lungo invecchiamento, ma regalano il meglio della loro fragranza se bevute giovani e fresche. Vini sinceri, pensati per essere stappati e goduti in compagnia. Scoprili qui sotto.",
    },
    wines: {
      eyebrow: "I vini",
      title: "La nostra selezione",
      types: { rosso: "Rosso", bianco: "Bianco", rosato: "Rosato", passito: "Passito" },
    },
    catalog: {
      title: "Il catalogo completo",
      cta: "Scarica il catalogo PDF",
      meta: "PDF",
    },
    labels: {
      eyebrow: "Etichette personalizzate",
      title: "Un vino con la tua etichetta",
      body: "Per matrimoni, battesimi, anniversari e ricorrenze speciali realizziamo etichette personalizzate con nomi, date e dediche: un regalo originale che racconta il vostro momento.",
      imageAlt: "Collage di etichette d'epoca di vini e spumanti",
    },
    contact: {
      eyebrow: "Contatti",
      title: "Vieni a trovarci",
      subtitle: "Contattaci per conoscere i nostri vini o per organizzare una visita.",
      whatsapp: "WhatsApp",
      email: "Email",
      instagram: "Instagram",
      address: "Indirizzo",
      openMaps: "Apri in Google Maps",
      mapTitle: "Mappa con la posizione dell'azienda",
      mapShow: "Mostra la mappa",
      mapConsent: "Cliccando accetti i cookie di Google.",
      imageAlt: "Grappoli di uva nera tra le foglie della vigna",
    },
    footer: {
      rights: "Vendita Vini. Tutti i diritti riservati.",
      privacy: "Privacy Policy",
      cookie: "Cookie Policy",
      contacts: "Contatti",
      legal: "Informazioni",
    },
    whatsapp: {
      label: "Contattaci su WhatsApp",
      message: "Buongiorno, vorrei ricevere maggiori informazioni sui vostri vini.",
    },
    wineDetail: {
      backToWines: "Torna ai vini",
      sparklingIconLabel: "Frizzantezza del vino",
      technicalTitle: "Informazioni tecniche",
      servingTemp: "Temperatura di servizio",
      alcohol: "Alcol",
      grapes: "Uvaggi",
      sensoryTitle: "Profilo sensoriale",
      sensoryScaleHint: "Scala da 1 a 4",
      sensoryLabels: {
        sweetness: "Dolcezza",
        acidity: "Acidità",
        fruitiness: "Fruttato",
        body: "Corpo",
        aroma: "Profumo",
      },
      pairingsTitle: "Abbinamenti",
      buyTitle: "Come acquistare",
      buyText:
        "Per conoscere disponibilità, modalità di spedizione e prezzi, contattami direttamente su WhatsApp.",
      buyCta: "Contattami su WhatsApp",
      downloadSheet: "Scarica la scheda del vino",
      downloadSheetPending: "Scheda tecnica in preparazione",
    },
  },
  en: {
    langLabel: "Select language",
    tagline: "Wines and sparkling wines",
    secondaryLogoLabel: "Comoda Bike",
    hero: {
      eyebrow: "Carcioffi · Wine shop",
      title: "Authentic wines from our land",
      cta: "Discover our wines",
      scrollHint: "Scroll down",
      scrollLabel: "Scroll",
      imageAlt: "Vineyard rows on the hills, with the estate house in the background",
    },
    about: {
      title: "The winery",
      body: "We are a small family-run estate, where our bond with the land turns into genuine, honest wines at an accessible price. We mainly make sparkling and semi-sparkling wines with a craft character: thanks to a minimal use of sulphites, our bottles are not made for long ageing but give their best fragrance when drunk young and fresh. Sincere wines, meant to be uncorked and enjoyed in good company. Discover them below.",
    },
    wines: {
      eyebrow: "The wines",
      title: "Our selection",
      types: { rosso: "Red", bianco: "White", rosato: "Rosé", passito: "Passito" },
    },
    catalog: {
      title: "The full catalogue",
      cta: "Download the PDF catalogue",
      meta: "PDF",
    },
    labels: {
      eyebrow: "Custom labels",
      title: "A wine with your own label",
      body: "For weddings, christenings, anniversaries and special occasions we create personalised labels with names, dates and dedications: an original gift that tells your story.",
      imageAlt: "Collage of vintage wine and sparkling wine labels",
    },
    contact: {
      eyebrow: "Contact",
      title: "Come and visit us",
      subtitle: "Get in touch to discover our wines or to arrange a visit.",
      whatsapp: "WhatsApp",
      email: "Email",
      instagram: "Instagram",
      address: "Address",
      openMaps: "Open in Google Maps",
      mapTitle: "Map showing the estate location",
      mapShow: "Show the map",
      mapConsent: "By clicking you accept Google cookies.",
      imageAlt: "Bunches of black grapes among the vine leaves",
    },
    footer: {
      rights: "Vendita Vini. All rights reserved.",
      privacy: "Privacy Policy",
      cookie: "Cookie Policy",
      contacts: "Contact",
      legal: "Information",
    },
    whatsapp: {
      label: "Contact us on WhatsApp",
      message: "Hello, I would like to receive more information about your wines.",
    },
    wineDetail: {
      backToWines: "Back to wines",
      sparklingIconLabel: "Wine effervescence",
      technicalTitle: "Technical information",
      servingTemp: "Serving temperature",
      alcohol: "Alcohol",
      grapes: "Grape varieties",
      sensoryTitle: "Sensory profile",
      sensoryScaleHint: "Scale from 1 to 4",
      sensoryLabels: {
        sweetness: "Sweetness",
        acidity: "Acidity",
        fruitiness: "Fruitiness",
        body: "Body",
        aroma: "Aroma",
      },
      pairingsTitle: "Pairings",
      buyTitle: "How to buy",
      buyText:
        "To find out about availability, shipping and prices, contact me directly on WhatsApp.",
      buyCta: "Contact me on WhatsApp",
      downloadSheet: "Download the wine sheet",
      downloadSheetPending: "Technical sheet coming soon",
    },
  },
  // PRIMA STESURA — da far revisionare prima della pubblicazione
  pl: {
    langLabel: "Wybierz język",
    tagline: "Wina i wina musujące",
    secondaryLogoLabel: "Comoda Bike",
    hero: {
      eyebrow: "Carcioffi · Sprzedaż win",
      title: "Autentyczne wina z naszego regionu",
      cta: "Poznaj nasze wina",
      scrollHint: "Przewiń w dół",
      scrollLabel: "Przewiń",
      imageAlt: "Rzędy winorośli na wzgórzach, a w tle dom gospodarstwa",
    },
    about: {
      title: "Winnica",
      body: "Jesteśmy małą, rodzinną firmą, w której więź z terroir przekłada się na wina szczere, uczciwe i w przystępnej cenie. Produkujemy głównie wina musujące i lekko musujące o rzemieślniczym charakterze: dzięki minimalnemu użyciu siarczynów nasze butelki nie są przeznaczone do długiego dojrzewania, lecz najlepiej oddają swój aromat pite młodo i świeżo. Wina szczere, stworzone po to, by je otwierać i delektować się nimi w dobrym towarzystwie. Odkryj je poniżej.",
    },
    wines: {
      eyebrow: "Wina",
      title: "Nasz wybór",
      types: { rosso: "Czerwone", bianco: "Białe", rosato: "Różowe", passito: "Passito" },
    },
    catalog: {
      title: "Pełny katalog",
      cta: "Pobierz katalog PDF",
      meta: "PDF",
    },
    labels: {
      eyebrow: "Personalizowane etykiety",
      title: "Wino z Twoją etykietą",
      body: "Na wesela, chrzciny, rocznice i wyjątkowe okazje tworzymy spersonalizowane etykiety z imionami, datami i dedykacjami: oryginalny prezent, który opowiada Waszą historię.",
      imageAlt: "Kolaż zabytkowych etykiet win i win musujących",
    },
    contact: {
      eyebrow: "Kontakt",
      title: "Odwiedź nas",
      subtitle: "Skontaktuj się z nami, aby poznać nasze wina lub zaplanować wizytę.",
      whatsapp: "WhatsApp",
      email: "E-mail",
      instagram: "Instagram",
      address: "Adres",
      openMaps: "Otwórz w Google Maps",
      mapTitle: "Mapa z lokalizacją gospodarstwa",
      mapShow: "Pokaż mapę",
      mapConsent: "Klikając, akceptujesz pliki cookie Google.",
      imageAlt: "Kiście ciemnych winogron wśród liści winorośli",
    },
    footer: {
      rights: "Vendita Vini. Wszelkie prawa zastrzeżone.",
      privacy: "Polityka prywatności",
      cookie: "Polityka cookies",
      contacts: "Kontakt",
      legal: "Informacje",
    },
    whatsapp: {
      label: "Skontaktuj się z nami na WhatsApp",
      message: "Dzień dobry, chciałbym otrzymać więcej informacji o Waszych winach.",
    },
    wineDetail: {
      backToWines: "Wróć do win",
      sparklingIconLabel: "Musowanie wina",
      technicalTitle: "Informacje techniczne",
      servingTemp: "Temperatura podawania",
      alcohol: "Alkohol",
      grapes: "Odmiany winogron",
      sensoryTitle: "Profil sensoryczny",
      sensoryScaleHint: "Skala od 1 do 4",
      sensoryLabels: {
        sweetness: "Słodkość",
        acidity: "Kwasowość",
        fruitiness: "Owocowość",
        body: "Ciało",
        aroma: "Aromat",
      },
      pairingsTitle: "Dobór do potraw",
      buyTitle: "Jak kupić",
      buyText:
        "Aby poznać dostępność, sposoby wysyłki i ceny, skontaktuj się z nami bezpośrednio przez WhatsApp.",
      buyCta: "Napisz do nas na WhatsApp",
      downloadSheet: "Pobierz kartę wina",
      downloadSheetPending: "Karta techniczna w przygotowaniu",
    },
  },
} as const;

export type Dictionary = (typeof translations)[Lang];
