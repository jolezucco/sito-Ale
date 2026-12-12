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
    legalPage: {
      title: "Privacy e Cookie",
      intro:
        "Come trattiamo i dati personali e quali cookie usa questo sito: in breve, nessun tracciamento e nessun dato raccolto durante la navigazione.",
      updated: "Ultimo aggiornamento: dicembre 2026",
      italianPrevails:
        "La versione italiana di questa pagina prevale sulle versioni in altre lingue.",
      contents: "In questa pagina",
      backHome: "Torna alla home",
      privacy: {
        title: "Informativa sulla privacy",
        blocks: [
          {
            heading: "Titolare del trattamento",
            text: [
              "Il titolare del trattamento è Azienda Agricola Carcioffi di Carcioffi Alessandro, con sede legale in Località Mangiavacca 1, 29010 Vernasca (PC), Italia.",
              "Codice fiscale CRCLSN87T22D611Z · Partita IVA 01803970332 · Email: aziendacarcioffi@gmail.com.",
            ],
          },
          {
            heading: "Quali dati trattiamo",
            text: [
              "Questo sito è informativo: non ha moduli di contatto, newsletter, aree riservate o pagamenti, quindi non raccoglie dati personali durante la navigazione.",
              "Se ci scrivi o ci chiami (email, telefono, WhatsApp, Instagram), riceviamo solo i dati che scegli di condividere, ad esempio nome, recapiti e testo del messaggio. Questi servizi hanno proprie informative privacy.",
            ],
          },
          {
            heading: "Finalità e base giuridica",
            text: [
              "Usiamo i dati per rispondere alle richieste di informazioni, alle richieste di acquisto e alle prenotazioni di visite: il trattamento si basa sull'esecuzione di un contratto o su misure precontrattuali e, negli altri casi, sul legittimo interesse a rispondere.",
              "Se effettui un acquisto, trattiamo i dati necessari ad adempiere agli obblighi di legge, in particolare fiscali e contabili.",
            ],
          },
          {
            heading: "Per quanto tempo",
            text: [
              "Conserviamo i dati per il tempo necessario a gestire la richiesta e gli obblighi collegati; poi vengono cancellati o resi anonimi.",
            ],
          },
          {
            heading: "Destinatari e trasferimenti",
            text: [
              "I dati non vengono venduti né diffusi. Possono essere trattati dai fornitori tecnici che ospitano il sito e la posta elettronica, nominati responsabili del trattamento ai sensi dell'art. 28 del GDPR.",
              "Il sito è ospitato su Vercel, che registra dati tecnici (ad esempio indirizzo IP, data e ora) per erogare e proteggere il servizio. Se un fornitore tratta dati fuori dallo Spazio Economico Europeo, il trasferimento avviene con le garanzie previste dal GDPR, come le clausole contrattuali standard.",
            ],
          },
          {
            heading: "I tuoi diritti",
            text: [
              "Puoi chiedere accesso, rettifica, cancellazione, limitazione, opposizione e portabilità dei dati, e revocare il consenso quando il trattamento si basa su di esso.",
              "Scrivi a aziendacarcioffi@gmail.com: risponderemo entro un mese. Puoi anche rivolgerti al Garante per la protezione dei dati personali (www.garanteprivacy.it).",
            ],
          },
          {
            heading: "Minori",
            text: [
              "Il sito non è destinato a minori di 18 anni e non raccogliamo consapevolmente i loro dati.",
            ],
          },
          {
            heading: "Modifiche",
            text: [
              "Possiamo aggiornare questa informativa. La versione vigente è quella pubblicata in questa pagina.",
            ],
          },
        ],
      },
      cookie: {
        title: "Cookie Policy",
        blocks: [
          {
            heading: "Cosa sono cookie e localStorage",
            text: [
              "I cookie sono piccoli file che un sito salva sul dispositivo. Tecnologie simili, come il localStorage, permettono di memorizzare informazioni nel browser. Qui parliamo di entrambi.",
            ],
          },
          {
            heading: "Nessun tracciamento",
            text: [
              "Questo sito non usa cookie di profilazione, cookie pubblicitari, strumenti di statistica o pixel di tracciamento.",
            ],
          },
          {
            heading: "La lingua scelta",
            text: [
              "Salviamo una sola informazione tecnica nel localStorage, con il nome vendita-vini-lang: la lingua scelta (it, en o pl). Serve a mostrarti il sito nella lingua preferita e resta finché non cancelli i dati del browser.",
              "È una preferenza tecnica necessaria alla funzione lingua e non richiede consenso.",
            ],
          },
          {
            heading: "Google Maps",
            text: [
              "La mappa nella sezione Contatti è incorporata da Google Maps, ma non si carica all'apertura della pagina: compare solo dopo un clic su «Mostra la mappa».",
              "Solo in quel momento il browser contatta Google, che può impostare cookie e raccogliere dati secondo la propria informativa (policies.google.com/privacy). Se non clicchi, nessuna richiesta viene inviata a Google.",
            ],
          },
          {
            heading: "Log del server",
            text: [
              "Il provider che ospita il sito (Vercel) registra i dati tecnici necessari a erogare e proteggere il servizio, come indirizzo IP, data, ora e pagina richiesta. Non sono usati per profilarti.",
            ],
          },
          {
            heading: "Gestire cookie e dati del browser",
            text: [
              "Puoi cancellare cookie e localStorage dalle impostazioni del browser: la lingua tornerà a quella predefinita (italiano). Bloccare i cookie di terze parti impedisce il caricamento della mappa.",
              "Le voci si trovano di solito in «Privacy» o «Cookie» nelle impostazioni di Chrome, Safari, Firefox ed Edge.",
            ],
          },
        ],
      },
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
    legalPage: {
      title: "Privacy and Cookies",
      intro:
        "How we handle personal data and which cookies this website uses: in short, no tracking and no data collected while you browse.",
      updated: "Last updated: December 2026",
      italianPrevails:
        "The Italian version of this page prevails over the versions in other languages.",
      contents: "On this page",
      backHome: "Back to home",
      privacy: {
        title: "Privacy notice",
        blocks: [
          {
            heading: "Data controller",
            text: [
              "The data controller is Azienda Agricola Carcioffi di Carcioffi Alessandro, with registered office at Località Mangiavacca 1, 29010 Vernasca (PC), Italy.",
              "Tax code CRCLSN87T22D611Z · VAT number 01803970332 · Email: aziendacarcioffi@gmail.com.",
            ],
          },
          {
            heading: "What data we process",
            text: [
              "This is an informational website: it has no contact forms, newsletter, reserved areas or payments, so it does not collect personal data while you browse.",
              "If you write or call us (email, phone, WhatsApp, Instagram), we only receive the data you choose to share, such as your name, contact details and the text of your message. Those services have their own privacy policies.",
            ],
          },
          {
            heading: "Purposes and legal basis",
            text: [
              "We use the data to answer enquiries, purchase requests and visit bookings: the processing is based on the performance of a contract or pre-contractual measures and, in other cases, on our legitimate interest in replying.",
              "If you make a purchase, we process the data needed to comply with legal obligations, in particular tax and accounting ones.",
            ],
          },
          {
            heading: "How long we keep data",
            text: [
              "We keep the data for the time needed to handle your request and any related obligations; afterwards it is deleted or anonymised.",
            ],
          },
          {
            heading: "Recipients and transfers",
            text: [
              "Data is never sold or disclosed. It may be processed by the technical providers that host the website and the email service, appointed as processors under Article 28 GDPR.",
              "The website is hosted on Vercel, which records technical data (such as IP address, date and time) to deliver and protect the service. If a provider processes data outside the European Economic Area, the transfer relies on the safeguards required by the GDPR, such as standard contractual clauses.",
            ],
          },
          {
            heading: "Your rights",
            text: [
              "You can request access, rectification, erasure, restriction, objection and portability of your data, and withdraw consent where processing is based on it.",
              "Write to aziendacarcioffi@gmail.com: we will reply within one month. You may also contact the Italian Data Protection Authority (www.garanteprivacy.it).",
            ],
          },
          {
            heading: "Minors",
            text: [
              "The website is not intended for people under 18 and we do not knowingly collect their data.",
            ],
          },
          {
            heading: "Changes",
            text: [
              "We may update this notice. The version in force is the one published on this page.",
            ],
          },
        ],
      },
      cookie: {
        title: "Cookie Policy",
        blocks: [
          {
            heading: "What cookies and localStorage are",
            text: [
              "Cookies are small files a website stores on your device. Similar technologies, such as localStorage, let the browser store information. This page covers both.",
            ],
          },
          {
            heading: "No tracking",
            text: [
              "This website uses no profiling or advertising cookies, no analytics tools and no tracking pixels.",
            ],
          },
          {
            heading: "Your language choice",
            text: [
              "We store one technical item in localStorage, named vendita-vini-lang: the language you chose (it, en or pl). It shows the site in your preferred language and stays until you clear your browser data.",
              "It is a technical preference required by the language feature and does not need consent.",
            ],
          },
          {
            heading: "Google Maps",
            text: [
              "The map in the Contact section is embedded from Google Maps, but it does not load when the page opens: it appears only after you click “Show the map”.",
              "Only then does the browser contact Google, which may set cookies and collect data under its own policy (policies.google.com/privacy). If you do not click, no request is sent to Google.",
            ],
          },
          {
            heading: "Server logs",
            text: [
              "The provider hosting the website (Vercel) records the technical data needed to deliver and protect the service, such as IP address, date, time and requested page. It is not used to profile you.",
            ],
          },
          {
            heading: "Managing cookies and browser data",
            text: [
              "You can clear cookies and localStorage in your browser settings: the language will return to the default (Italian). Blocking third-party cookies prevents the map from loading.",
              "These options are usually under “Privacy” or “Cookies” in the settings of Chrome, Safari, Firefox and Edge.",
            ],
          },
        ],
      },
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
    legalPage: {
      title: "Prywatność i pliki cookie",
      intro:
        "Jak przetwarzamy dane osobowe i jakich plików cookie używa ta strona: krótko mówiąc, bez śledzenia i bez zbierania danych podczas przeglądania.",
      updated: "Ostatnia aktualizacja: grudzień 2026",
      italianPrevails:
        "Wersja włoska tej strony ma pierwszeństwo przed wersjami w innych językach.",
      contents: "Na tej stronie",
      backHome: "Wróć do strony głównej",
      privacy: {
        title: "Informacja o prywatności",
        blocks: [
          {
            heading: "Administrator danych",
            text: [
              "Administratorem danych jest Azienda Agricola Carcioffi di Carcioffi Alessandro, z siedzibą przy Località Mangiavacca 1, 29010 Vernasca (PC), Włochy.",
              "Kod podatkowy CRCLSN87T22D611Z · NIP 01803970332 · E-mail: aziendacarcioffi@gmail.com.",
            ],
          },
          {
            heading: "Jakie dane przetwarzamy",
            text: [
              "Ta strona ma charakter informacyjny: nie zawiera formularzy kontaktowych, newslettera, stref zastrzeżonych ani płatności, więc nie zbiera danych osobowych podczas przeglądania.",
              "Jeśli napiszesz lub zadzwonisz (e-mail, telefon, WhatsApp, Instagram), otrzymujemy tylko dane, którymi zdecydujesz się podzielić, na przykład imię, dane kontaktowe i treść wiadomości. Te serwisy mają własne polityki prywatności.",
            ],
          },
          {
            heading: "Cele i podstawa prawna",
            text: [
              "Dane wykorzystujemy, aby odpowiadać na zapytania, prośby o zakup i rezerwacje wizyt: przetwarzanie opiera się na wykonaniu umowy lub działaniach przedkontraktowych, a w pozostałych przypadkach na naszym uzasadnionym interesie w udzieleniu odpowiedzi.",
              "Jeśli dokonasz zakupu, przetwarzamy dane potrzebne do wypełnienia obowiązków prawnych, w szczególności podatkowych i księgowych.",
            ],
          },
          {
            heading: "Jak długo przechowujemy dane",
            text: [
              "Przechowujemy dane przez czas potrzebny do obsługi zapytania i związanych z nim obowiązków; następnie są usuwane lub anonimizowane.",
            ],
          },
          {
            heading: "Odbiorcy i przekazywanie danych",
            text: [
              "Dane nie są sprzedawane ani udostępniane. Mogą być przetwarzane przez dostawców technicznych, którzy hostują stronę i pocztę e-mail, wyznaczonych jako podmioty przetwarzające zgodnie z art. 28 RODO.",
              "Strona jest hostowana w Vercel, który rejestruje dane techniczne (np. adres IP, datę i godzinę) w celu świadczenia i ochrony usługi. Jeśli dostawca przetwarza dane poza Europejskim Obszarem Gospodarczym, przekazanie odbywa się na podstawie zabezpieczeń wymaganych przez RODO, takich jak standardowe klauzule umowne.",
            ],
          },
          {
            heading: "Twoje prawa",
            text: [
              "Możesz zażądać dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, sprzeciwu i przenoszenia, a także wycofać zgodę, jeśli przetwarzanie się na niej opiera.",
              "Napisz na aziendacarcioffi@gmail.com: odpowiemy w ciągu miesiąca. Możesz też zwrócić się do włoskiego organu ochrony danych (www.garanteprivacy.it).",
            ],
          },
          {
            heading: "Osoby niepełnoletnie",
            text: [
              "Strona nie jest przeznaczona dla osób poniżej 18 lat i nie zbieramy świadomie ich danych.",
            ],
          },
          {
            heading: "Zmiany",
            text: [
              "Możemy aktualizować tę informację. Obowiązuje wersja opublikowana na tej stronie.",
            ],
          },
        ],
      },
      cookie: {
        title: "Polityka cookies",
        blocks: [
          {
            heading: "Czym są pliki cookie i localStorage",
            text: [
              "Pliki cookie to małe pliki, które strona zapisuje na urządzeniu. Podobne technologie, takie jak localStorage, pozwalają przeglądarce przechowywać informacje. Ta strona dotyczy obu.",
            ],
          },
          {
            heading: "Brak śledzenia",
            text: [
              "Ta strona nie używa plików cookie do profilowania ani reklamowych, narzędzi statystycznych ani pikseli śledzących.",
            ],
          },
          {
            heading: "Wybrany język",
            text: [
              "W localStorage zapisujemy jedną informację techniczną o nazwie vendita-vini-lang: wybrany język (it, en lub pl). Dzięki niej strona wyświetla się w preferowanym języku i pozostaje do momentu wyczyszczenia danych przeglądarki.",
              "To preferencja techniczna wymagana przez funkcję wyboru języka i nie wymaga zgody.",
            ],
          },
          {
            heading: "Google Maps",
            text: [
              "Mapa w sekcji Kontakt jest osadzona z Google Maps, ale nie ładuje się przy otwarciu strony: pojawia się dopiero po kliknięciu „Pokaż mapę”.",
              "Dopiero wtedy przeglądarka łączy się z Google, które może ustawiać pliki cookie i zbierać dane zgodnie z własną polityką (policies.google.com/privacy). Jeśli nie klikniesz, żadne zapytanie nie jest wysyłane do Google.",
            ],
          },
          {
            heading: "Logi serwera",
            text: [
              "Dostawca hostujący stronę (Vercel) rejestruje dane techniczne potrzebne do świadczenia i ochrony usługi, takie jak adres IP, data, godzina i żądana strona. Nie są używane do profilowania.",
            ],
          },
          {
            heading: "Zarządzanie plikami cookie i danymi przeglądarki",
            text: [
              "Możesz usunąć pliki cookie i localStorage w ustawieniach przeglądarki: język wróci do domyślnego (włoski). Zablokowanie plików cookie stron trzecich uniemożliwia załadowanie mapy.",
              "Opcje te znajdują się zwykle w sekcjach „Prywatność” lub „Pliki cookie” w ustawieniach Chrome, Safari, Firefox i Edge.",
            ],
          },
        ],
      },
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
