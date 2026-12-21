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
      mapConsent:
        "Cliccando verrà caricata una mappa di Google Maps, che potrebbe utilizzare cookie e trattare dati personali. [Informativa privacy di Google](https://policies.google.com/privacy)",
      imageAlt: "Grappoli di uva nera tra le foglie della vigna",
    },
    footer: {
      rights: "Vendita Vini. Tutti i diritti riservati.",
      privacy: "Privacy Policy",
      cookie: "Cookie Policy",
      contacts: "Contatti",
      legal: "Informazioni",
    },
    notFound: {
      metaTitle: "Pagina non trovata — Carcioffi",
      title: "Pagina non trovata",
      description: "La pagina che stai cercando non esiste o è stata spostata.",
      cta: "Torna alla home",
    },
    legalPage: {
      meta: {
        title: "Privacy e Cookie — Carcioffi",
        description:
          "Informativa privacy e cookie policy di Azienda Agricola Carcioffi: dati trattati, lingua salvata nel browser e mappa Google caricata solo dopo un clic.",
      },
      title: "Privacy e Cookie",
      intro:
        "Come trattiamo i dati personali e quali cookie usa questo sito: per navigare non ti chiediamo dati personali, non usiamo strumenti di tracciamento e la mappa Google si carica solo dopo un clic.",
      italianPrevails:
        "La versione italiana di questa pagina prevale sulle versioni in altre lingue.",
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
              "Questo sito ha finalità esclusivamente informative e non dispone di moduli di contatto, newsletter, aree riservate o sistemi di pagamento online.",
              "Non richiediamo dati personali per navigare e non utilizziamo strumenti di tracciamento o profilazione.",
              "Durante la navigazione, il fornitore di hosting può trattare dati tecnici, come indirizzo IP, data, ora e pagina richiesta, necessari all'erogazione e alla sicurezza del servizio.",
              "Le eventuali vendite vengono gestite direttamente dalla cantina, al di fuori del sito: il sito non è un negozio online e non consente acquisti, ordini o pagamenti.",
            ],
          },
          {
            heading: "Dati tecnici di navigazione",
            text: [
              "Il fornitore di hosting Cloudflare può trattare dati tecnici generati dalla connessione, come indirizzo IP, data e ora della richiesta, pagina richiesta, informazioni sul browser e sul dispositivo, necessari a erogare il sito e a garantirne la sicurezza. Non utilizziamo questi dati per identificarti o profilarti.",
            ],
          },
          {
            heading: "Dati comunicati volontariamente",
            text: [
              "Se ci scrivi o ci chiami tramite email, telefono o WhatsApp, trattiamo i dati che scegli di comunicarci, come nome, recapito telefonico, indirizzo email, contenuto del messaggio ed eventuali allegati. Ti chiediamo di non inviare dati non necessari alla tua richiesta.",
              "WhatsApp, Gmail e la rete telefonica sono servizi esterni: i relativi dati di traffico sono trattati dai rispettivi fornitori secondo le proprie informative.",
            ],
          },
          {
            heading: "Dati per acquisti e adempimenti fiscali",
            text: [
              "Se da una richiesta nasce un acquisto, gestito direttamente dalla cantina e al di fuori del sito, trattiamo i dati necessari a concludere e gestire la vendita (ad esempio dati anagrafici, di contatto e di spedizione) e ad adempiere agli obblighi fiscali e contabili previsti dalla legge (ad esempio dati di fatturazione).",
            ],
          },
          {
            heading: "Finalità e basi giuridiche",
            text: [
              "Rispondere a richieste informative o commerciali e gestire le comunicazioni: il trattamento si basa sull'esecuzione di misure precontrattuali o di un contratto (art. 6, par. 1, lett. b, GDPR) e, quando non ricorre, sul legittimo interesse a rispondere alle richieste (art. 6, par. 1, lett. f, GDPR).",
              "Gestire un eventuale acquisto e adempiere agli obblighi di legge, in particolare fiscali e contabili: il trattamento si basa sull'esecuzione del contratto e sull'adempimento di obblighi di legge (art. 6, par. 1, lett. b e c, GDPR).",
              "Garantire l'erogazione, la sicurezza e il corretto funzionamento del sito: i dati tecnici di navigazione sono trattati sulla base del legittimo interesse del titolare e del fornitore di hosting (art. 6, par. 1, lett. f, GDPR).",
            ],
          },
          {
            heading: "Destinatari",
            text: [
              "I dati personali non sono venduti né diffusi.",
              "Per l'hosting ci avvaliamo di Cloudflare, che tratta i dati tecnici necessari a erogare e proteggere il sito.",
              "La posta elettronica è gestita tramite Google (Gmail); Google tratta i dati secondo le proprie condizioni e la propria [informativa privacy](https://policies.google.com/privacy).",
              "WhatsApp e Instagram sono servizi di Meta utilizzati solo se scegli di contattarci o aprire quei collegamenti; Meta tratta i dati secondo le proprie informative. Il servizio di mappe è Google Maps: la mappa viene caricata solo dopo un clic, come spiegato nella Cookie Policy.",
            ],
          },
          {
            heading: "Trasferimenti fuori dallo Spazio Economico Europeo",
            text: [
              "Alcuni dei fornitori indicati, come Google, Meta e Cloudflare, possono trattare dati anche fuori dallo Spazio Economico Europeo, in particolare negli Stati Uniti.",
              "Quando il trasferimento è necessario, avviene sulla base di decisioni di adeguatezza della Commissione europea, ove applicabili, o di altre garanzie previste dal GDPR, come le clausole contrattuali standard. Le garanzie applicabili dipendono dal singolo fornitore e dal servizio. Per informazioni sulle garanzie adottate e, ove applicabile, per ottenerne copia, scrivi a [aziendacarcioffi@gmail.com](mailto:aziendacarcioffi@gmail.com).",
            ],
          },
          {
            heading: "Per quanto tempo conserviamo i dati",
            text: [
              "Le comunicazioni e le richieste informative ricevute tramite email, telefono o WhatsApp sono conservate per il tempo necessario a gestirle e a mantenere i successivi rapporti. Non vengono cancellate automaticamente dopo la risposta.",
              "Le comunicazioni relative a eventuali acquisti sono conservate per il tempo necessario a gestire il rapporto e gli obblighi collegati.",
              "La documentazione fiscale e contabile applicabile è conservata per 10 anni, salvo ulteriori obblighi normativi.",
              "I log tecnici del fornitore di hosting sono conservati secondo le politiche e le impostazioni di Cloudflare relative al piano utilizzato.",
            ],
          },
          {
            heading: "Natura del conferimento",
            text: [
              "Non è necessario fornire dati personali per consultare il sito.",
              "Il conferimento dei dati per contattare l'azienda è facoltativo. Senza un recapito adeguato potrebbe non essere possibile rispondere alla richiesta.",
              "Alcuni dati possono essere necessari per concludere e gestire un eventuale acquisto; in mancanza, la cantina potrebbe non essere in grado di procedere.",
              "I dati richiesti dalla normativa fiscale sono obbligatori nei casi previsti dalla legge.",
            ],
          },
          {
            heading: "Decisioni automatizzate",
            text: [
              "Non effettuiamo processi decisionali automatizzati, compresa la profilazione, ai sensi dell'art. 22 del GDPR.",
            ],
          },
          {
            heading: "I tuoi diritti",
            text: [
              "Puoi chiedere l'accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione del trattamento, l'opposizione e, ove applicabile, la portabilità dei dati.",
              "Puoi inoltre revocare il consenso quando il trattamento si basa su di esso, senza pregiudicare la liceità del trattamento effettuato prima della revoca. Per esercitare i tuoi diritti scrivi a [aziendacarcioffi@gmail.com](mailto:aziendacarcioffi@gmail.com): risponderemo entro un mese, salvo proroghe previste dalla legge.",
              "Hai diritto di proporre reclamo al Garante per la protezione dei dati personali, le cui informazioni di contatto sono disponibili sul sito [www.garanteprivacy.it](https://www.garanteprivacy.it).",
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
              "Possiamo aggiornare questa informativa per adeguarla a modifiche normative o del sito. La versione vigente è quella pubblicata in questa pagina.",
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
              "I cookie sono piccoli file che un sito salva sul dispositivo. Tecnologie simili, come il localStorage, permettono di memorizzare informazioni nel browser. Questa pagina riguarda entrambi.",
            ],
          },
          {
            heading: "Nessun tracciamento o profilazione",
            text: [
              "Questo sito non usa cookie di profilazione, cookie pubblicitari, strumenti di statistica o analytics, pixel di tracciamento o altri strumenti simili.",
              "Non mostriamo un banner cookie generale perché, prima di un'interazione dell'utente, non carichiamo cookie o strumenti non tecnici. Il sito memorizza nel browser esclusivamente la preferenza relativa alla lingua. Dopo il caricamento volontario di Google Maps, Google potrebbe impostare cookie di terze parti secondo le proprie condizioni.",
            ],
          },
          {
            heading: "Preferenza della lingua (localStorage)",
            text: [
              "Salviamo una sola informazione tecnica nel localStorage con il nome vendita-vini-lang: la lingua scelta tra it, en e pl. Serve a mostrarti il sito nella lingua preferita e resta fino alla cancellazione dei dati del browser. È una preferenza tecnica necessaria alla funzione di scelta della lingua e non richiede consenso; il valore viene salvato solo quando scegli una lingua.",
            ],
          },
          {
            heading: "Google Maps",
            text: [
              "La mappa nella sezione Contatti è incorporata da Google Maps, ma non si carica all'apertura della pagina: compare solo dopo un clic su «Mostra la mappa». Prima del clic il browser non contatta Google Maps e non vengono caricati contenuti Google.",
              "Solo dopo il clic il browser contatta Google e carica la mappa; Google può utilizzare cookie e trattare dati personali, come l'indirizzo IP, secondo la propria [informativa privacy](https://policies.google.com/privacy) e [cookie policy](https://policies.google.com/technologies/cookies). Il caricamento non è automatico al ricaricamento della pagina: serve un nuovo clic.",
            ],
          },
        ],
        table: {
          title: "Riepilogo di cookie e localStorage",
          intro:
            "La tabella riporta le tecnologie utilizzate dal sito. Per Google Maps non indichiamo nomi o durate dei cookie perché sono stabiliti da Google e possono variare.",
          headers: [
            "Nome o tecnologia",
            "Tipologia",
            "Fornitore",
            "Finalità",
            "Durata",
            "Condizioni di utilizzo / consenso",
          ],
          rows: [
            [
              "vendita-vini-lang",
              "localStorage tecnico",
              "Questo sito (Carcioffi)",
              "Memorizza la lingua scelta tra it, en e pl",
              "Fino alla cancellazione dei dati del browser",
              "Non richiesto per questa preferenza tecnica",
            ],
            [
              "Cookie di Google Maps (nomi e durate variabili)",
              "Cookie di terze parti",
              "Google",
              "Visualizzazione della mappa, sicurezza e preferenze; altri usi secondo l'informativa di Google",
              "Stabiliti da Google; durata variabile",
              "Solo dopo clic su «Mostra la mappa»; nessuna richiesta prima del clic",
            ],
          ],
        },
        closingBlocks: [
          {
            heading: "Log tecnici del server",
            text: [
              "Il fornitore che ospita il sito (Cloudflare) può registrare dati tecnici necessari a erogare e proteggere il servizio, come indirizzo IP, data, ora e pagina richiesta. Questi log sono conservati secondo le politiche e le impostazioni di Cloudflare relative al piano utilizzato. Non sono usati da noi per profilarti.",
            ],
          },
          {
            heading: "Gestire cookie e dati del browser",
            text: [
              "Puoi cancellare cookie e localStorage dalle impostazioni del browser: la lingua tornerà a quella predefinita (italiano). Bloccare i cookie di terze parti impedisce il caricamento della mappa.",
              "Le voci si trovano di solito in «Privacy» o «Cookie» nelle impostazioni di Chrome, Safari, Firefox ed Edge. Per Google puoi consultare la sua [cookie policy](https://policies.google.com/technologies/cookies).",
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
      mapConsent:
        "By clicking, a Google Maps map will be loaded, which may use cookies and process personal data. [Google privacy policy](https://policies.google.com/privacy)",
      imageAlt: "Bunches of black grapes among the vine leaves",
    },
    footer: {
      rights: "Vendita Vini. All rights reserved.",
      privacy: "Privacy Policy",
      cookie: "Cookie Policy",
      contacts: "Contact",
      legal: "Information",
    },
    notFound: {
      metaTitle: "Page not found — Carcioffi",
      title: "Page not found",
      description: "The page you're looking for doesn't exist or has been moved.",
      cta: "Back to home",
    },
    legalPage: {
      meta: {
        title: "Privacy and Cookies — Carcioffi",
        description:
          "Privacy notice and cookie policy of Azienda Agricola Carcioffi: data processed, language stored in the browser and Google Maps loaded only after a click.",
      },
      title: "Privacy and Cookies",
      intro:
        "How we handle personal data and which cookies this website uses: we ask for no personal data to browse, we do not track you, and Google Maps loads only after a click.",
      italianPrevails:
        "The Italian version of this page prevails over the versions in other languages.",
      backHome: "Back to home",
      privacy: {
        title: "Privacy Policy",
        blocks: [
          {
            heading: "Data controller",
            text: [
              "The data controller is Azienda Agricola Carcioffi di Carcioffi Alessandro, with registered office at Località Mangiavacca 1, 29010 Vernasca (PC), Italy.",
              "Tax code (Codice Fiscale) CRCLSN87T22D611Z · VAT number (Partita IVA) 01803970332 · Email: aziendacarcioffi@gmail.com.",
            ],
          },
          {
            heading: "What data we process",
            text: [
              "This website is for information purposes only and has no contact forms, newsletter, reserved areas or online payment systems.",
              "We do not ask for personal data to browse and we do not use tracking or profiling tools.",
              "While you browse, the hosting provider may process technical data, such as IP address, date, time and requested page, needed to deliver and secure the service.",
              "Any sales are handled directly by the winery, outside the website: the website is not an online shop and does not allow purchases, orders or payments.",
            ],
          },
          {
            heading: "Technical browsing data",
            text: [
              "The hosting provider Cloudflare may process technical data generated by the connection, such as IP address, date and time of the request, requested page, and browser and device information, needed to deliver the website and keep it secure. We do not use this data to identify or profile you.",
            ],
          },
          {
            heading: "Data you provide voluntarily",
            text: [
              "If you write to us or call us by email, phone or WhatsApp, we process the data you choose to share, such as your name, phone number, email address, message content and any attachments. Please do not send data that is not needed for your request.",
              "WhatsApp, Gmail and the phone network are external services: traffic data is processed by the respective providers under their own privacy policies.",
            ],
          },
          {
            heading: "Data for purchases and tax obligations",
            text: [
              "If an enquiry leads to a purchase, handled directly by the winery outside the website, we process the data needed to conclude and manage the sale (for example identity, contact and shipping details) and to comply with tax and accounting obligations under the law (for example billing details).",
            ],
          },
          {
            heading: "Purposes and legal bases",
            text: [
              "Responding to information or commercial enquiries and handling communications: processing is based on pre-contractual or contractual measures (Art. 6(1)(b) GDPR) and, where this does not apply, on our legitimate interest in answering requests (Art. 6(1)(f) GDPR).",
              "Managing a possible purchase and complying with legal obligations, in particular tax and accounting ones: processing is based on the performance of a contract and compliance with legal obligations (Art. 6(1)(b) and (c) GDPR).",
              "Delivering the website and ensuring its security and proper operation: technical browsing data is processed on the basis of the legitimate interest of the controller and the hosting provider (Art. 6(1)(f) GDPR).",
            ],
          },
          {
            heading: "Recipients",
            text: [
              "Personal data is not sold or disclosed.",
              "For hosting we use Cloudflare, which processes the technical data needed to deliver and protect the website.",
              "Email is handled through Google (Gmail); Google processes data under its own terms and [privacy policy](https://policies.google.com/privacy).",
              "WhatsApp and Instagram are Meta services used only if you choose to contact us or open those links; Meta processes data under its own policies. The map service is Google Maps: the map is loaded only after a click, as explained in the Cookie Policy.",
            ],
          },
          {
            heading: "Transfers outside the European Economic Area",
            text: [
              "Some of the providers mentioned above, such as Google, Meta and Cloudflare, may process data outside the European Economic Area, in particular in the United States.",
              "Where a transfer is necessary, it takes place on the basis of adequacy decisions of the European Commission, where applicable, or other safeguards required by the GDPR, such as standard contractual clauses. The applicable safeguards depend on the individual provider and service. For information on the safeguards adopted and, where applicable, to obtain a copy, write to [aziendacarcioffi@gmail.com](mailto:aziendacarcioffi@gmail.com).",
            ],
          },
          {
            heading: "How long we keep data",
            text: [
              "Communications and information enquiries received by email, phone or WhatsApp are kept for as long as needed to handle them and maintain any follow-up relationship. They are not deleted automatically after we reply.",
              "Communications relating to possible purchases are kept for as long as needed to manage the relationship and related obligations.",
              "Applicable tax and accounting records are kept for 10 years, unless further legal obligations apply.",
              "Technical logs of the hosting provider are kept according to Cloudflare's policies and settings for the plan in use.",
            ],
          },
          {
            heading: "Nature of the provision",
            text: [
              "You do not need to provide personal data to browse the website.",
              "Providing data to contact the company is optional. Without adequate contact details, we may not be able to answer your request.",
              "Some data may be necessary to conclude and manage a possible purchase; without it, the winery may not be able to proceed.",
              "Data required by tax law is mandatory in the cases provided for by law.",
            ],
          },
          {
            heading: "Automated decision-making",
            text: [
              "We do not carry out automated decision-making, including profiling, within the meaning of Article 22 GDPR.",
            ],
          },
          {
            heading: "Your rights",
            text: [
              "You can request access to your data, rectification, erasure, restriction of processing, objection and, where applicable, data portability.",
              "You can also withdraw consent where processing is based on it, without affecting the lawfulness of processing before withdrawal. To exercise your rights, write to [aziendacarcioffi@gmail.com](mailto:aziendacarcioffi@gmail.com): we will reply within one month, subject to extensions provided by law.",
              "You have the right to lodge a complaint with the Italian Data Protection Authority (Garante per la protezione dei dati personali), whose contact details are available at [www.garanteprivacy.it](https://www.garanteprivacy.it).",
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
              "We may update this notice to reflect changes in the law or on the website. The version in force is the one published on this page.",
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
            heading: "No tracking or profiling",
            text: [
              "This website uses no profiling or advertising cookies, no analytics or statistics tools, no tracking pixels or similar tools.",
              "We do not show a general cookie banner because we do not load non-technical cookies or tools before the user interacts with the page. The website stores in the browser only the language preference. After Google Maps is loaded voluntarily, Google may set third-party cookies under its own terms.",
            ],
          },
          {
            heading: "Language preference (localStorage)",
            text: [
              "We store one technical item in localStorage named vendita-vini-lang: the language chosen from among it, en and pl. It shows the website in your preferred language and stays until you clear your browser data. It is a technical preference required by the language selection feature and does not require consent; the value is saved only when you choose a language.",
            ],
          },
          {
            heading: "Google Maps",
            text: [
              "The map in the Contact section is embedded from Google Maps, but it does not load when the page opens: it appears only after clicking “Show the map”. Before the click the browser does not contact Google Maps and no Google content is loaded.",
              "Only after the click does the browser contact Google and load the map; Google may use cookies and process personal data, such as your IP address, under its own [privacy policy](https://policies.google.com/privacy) and [cookie policy](https://policies.google.com/technologies/cookies). The map does not load automatically when you refresh the page: a new click is required.",
            ],
          },
        ],
        table: {
          title: "Cookies and localStorage at a glance",
          intro:
            "The table lists the technologies used by the website. For Google Maps we do not list cookie names or durations because they are set by Google and may vary.",
          headers: [
            "Name or technology",
            "Type",
            "Provider",
            "Purpose",
            "Duration",
            "Conditions of use / consent",
          ],
          rows: [
            [
              "vendita-vini-lang",
              "Technical localStorage",
              "This website (Carcioffi)",
              "Stores the chosen language: it, en or pl",
              "Until browser data is cleared",
              "Not required for this technical preference",
            ],
            [
              "Google Maps cookies (names and durations vary)",
              "Third-party cookies",
              "Google",
              "Displaying the map, security and preferences; other uses under Google's policy",
              "Set by Google; duration varies",
              "Only after clicking “Show the map”; no request before the click",
            ],
          ],
        },
        closingBlocks: [
          {
            heading: "Server technical logs",
            text: [
              "The provider hosting the website (Cloudflare) may record technical data needed to deliver and protect the service, such as IP address, date, time and requested page. These logs are kept according to Cloudflare's policies and settings for the plan in use. We do not use them to profile you.",
            ],
          },
          {
            heading: "Managing cookies and browser data",
            text: [
              "You can clear cookies and localStorage in your browser settings: the language will return to the default (Italian). Blocking third-party cookies prevents the map from loading.",
              "These options are usually under “Privacy” or “Cookies” in the settings of Chrome, Safari, Firefox and Edge. For Google, you can also consult its [cookie policy](https://policies.google.com/technologies/cookies).",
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
      mapConsent:
        "Po kliknięciu zostanie załadowana mapa Google Maps, która może używać plików cookie i przetwarzać dane osobowe. [Polityka prywatności Google](https://policies.google.com/privacy)",
      imageAlt: "Kiście ciemnych winogron wśród liści winorośli",
    },
    footer: {
      rights: "Vendita Vini. Wszelkie prawa zastrzeżone.",
      privacy: "Polityka prywatności",
      cookie: "Polityka cookies",
      contacts: "Kontakt",
      legal: "Informacje",
    },
    notFound: {
      metaTitle: "Nie znaleziono strony — Carcioffi",
      title: "Nie znaleziono strony",
      description: "Strona, której szukasz, nie istnieje lub została przeniesiona.",
      cta: "Wróć do strony głównej",
    },
    legalPage: {
      meta: {
        title: "Prywatność i pliki cookie — Carcioffi",
        description:
          "Informacja o prywatności i polityka cookies Azienda Agricola Carcioffi: przetwarzane dane, język zapisany w przeglądarce i mapa Google ładowana dopiero po kliknięciu.",
      },
      title: "Prywatność i pliki cookie",
      intro:
        "Jak przetwarzamy dane osobowe i jakich plików cookie używa ta strona: do przeglądania nie wymagamy danych osobowych, nie stosujemy narzędzi śledzących, a mapa Google ładuje się dopiero po kliknięciu.",
      italianPrevails:
        "Wersja włoska tej strony ma pierwszeństwo przed wersjami w innych językach.",
      backHome: "Wróć do strony głównej",
      privacy: {
        title: "Polityka prywatności",
        blocks: [
          {
            heading: "Administrator danych",
            text: [
              "Administratorem danych jest Azienda Agricola Carcioffi di Carcioffi Alessandro, z siedzibą przy Località Mangiavacca 1, 29010 Vernasca (PC), Włochy.",
              "Codice Fiscale (kod identyfikacji podatkowej): CRCLSN87T22D611Z · Partita IVA (numer VAT): 01803970332 · E-mail: aziendacarcioffi@gmail.com.",
            ],
          },
          {
            heading: "Jakie dane przetwarzamy",
            text: [
              "Ta strona ma wyłącznie charakter informacyjny i nie zawiera formularzy kontaktowych, newslettera, stref zastrzeżonych ani systemów płatności online.",
              "Do przeglądania nie wymagamy podawania danych osobowych i nie stosujemy narzędzi śledzących ani profilujących.",
              "Podczas przeglądania dostawca hostingu może przetwarzać dane techniczne, takie jak adres IP, data, godzina i żądana strona, niezbędne do świadczenia i zabezpieczenia usługi.",
              "Ewentualna sprzedaż jest obsługiwana bezpośrednio przez winnicę, poza stroną: strona nie jest sklepem internetowym i nie umożliwia zakupów, składania zamówień ani płatności.",
            ],
          },
          {
            heading: "Techniczne dane z przeglądania",
            text: [
              "Dostawca hostingu Cloudflare może przetwarzać dane techniczne powstałe w związku z połączeniem, takie jak adres IP, data i godzina żądania, żądana strona oraz informacje o przeglądarce i urządzeniu, niezbędne do świadczenia usługi i zapewnienia bezpieczeństwa strony. Nie wykorzystujemy tych danych do identyfikowania ani profilowania użytkownika.",
            ],
          },
          {
            heading: "Dane podane dobrowolnie",
            text: [
              "Jeśli napiszesz lub zadzwonisz do nas e-mailem, telefonicznie lub przez WhatsApp, przetwarzamy dane, którymi zdecydujesz się podzielić, takie jak imię, numer telefonu, adres e-mail, treść wiadomości i ewentualne załączniki. Prosimy nie przesyłać danych, które nie są potrzebne do obsługi zapytania.",
              "WhatsApp, Gmail i sieć telefoniczna to usługi zewnętrzne: dane transmisyjne są przetwarzane przez odpowiednich dostawców zgodnie z ich politykami prywatności.",
            ],
          },
          {
            heading: "Dane do zakupów i obowiązków podatkowych",
            text: [
              "Jeśli zapytanie prowadzi do zakupu, obsługiwanego bezpośrednio przez winnicę poza stroną, przetwarzamy dane niezbędne do zawarcia i obsługi sprzedaży (na przykład dane identyfikacyjne, kontaktowe i wysyłkowe) oraz do wypełnienia obowiązków podatkowych i księgowych wynikających z prawa (na przykład dane do faktury).",
            ],
          },
          {
            heading: "Cele i podstawy prawne",
            text: [
              "Odpowiadanie na zapytania informacyjne lub handlowe i obsługa korespondencji: przetwarzanie opiera się na działaniach przedkontraktowych lub wykonaniu umowy (art. 6 ust. 1 lit. b RODO), a gdy nie ma to zastosowania – na naszym uzasadnionym interesie w udzieleniu odpowiedzi (art. 6 ust. 1 lit. f RODO).",
              "Obsługa ewentualnego zakupu i wypełnianie obowiązków prawnych, w szczególności podatkowych i księgowych: przetwarzanie opiera się na wykonaniu umowy i wypełnieniu obowiązków prawnych (art. 6 ust. 1 lit. b i c RODO).",
              "Świadczenie strony oraz zapewnienie jej bezpieczeństwa i prawidłowego działania: techniczne dane z przeglądania są przetwarzane w oparciu o uzasadniony interes administratora i dostawcy hostingu (art. 6 ust. 1 lit. f RODO).",
            ],
          },
          {
            heading: "Odbiorcy",
            text: [
              "Dane osobowe nie są sprzedawane ani ujawniane.",
              "Do hostingu korzystamy z Cloudflare, który przetwarza dane techniczne niezbędne do świadczenia usługi i zabezpieczenia strony.",
              "Poczta e-mail jest obsługiwana przez Google (Gmail); Google przetwarza dane zgodnie z własnymi warunkami i [polityką prywatności](https://policies.google.com/privacy).",
              "WhatsApp i Instagram to usługi Meta, z których korzystamy tylko wtedy, gdy zdecydujesz się skontaktować z nami lub otworzyć te linki; Meta przetwarza dane zgodnie z własnymi politykami. Usługą map jest Google Maps: mapa ładuje się dopiero po kliknięciu, jak wyjaśniono w Polityce cookies.",
            ],
          },
          {
            heading: "Przekazywanie danych poza Europejski Obszar Gospodarczy",
            text: [
              "Niektórzy z wymienionych dostawców, tacy jak Google, Meta i Cloudflare, mogą przetwarzać dane również poza Europejskim Obszarem Gospodarczym, w szczególności w Stanach Zjednoczonych.",
              "Jeżeli przekazanie jest konieczne, odbywa się na podstawie decyzji Komisji Europejskiej o odpowiednim poziomie ochrony, jeśli mają zastosowanie, lub innych gwarancji wymaganych przez RODO, takich jak standardowe klauzule umowne. Odpowiednie gwarancje zależą od danego dostawcy i usługi. Informacje o stosowanych gwarancjach oraz, jeśli ma to zastosowanie, ich kopię można uzyskać, pisząc na adres [aziendacarcioffi@gmail.com](mailto:aziendacarcioffi@gmail.com).",
            ],
          },
          {
            heading: "Jak długo przechowujemy dane",
            text: [
              "Korespondencja i zapytania informacyjne otrzymane e-mailem, telefonicznie lub przez WhatsApp są przechowywane przez czas potrzebny do ich obsługi i utrzymania ewentualnych dalszych relacji. Nie są automatycznie usuwane po udzieleniu odpowiedzi.",
              "Korespondencja dotycząca ewentualnych zakupów jest przechowywana przez czas potrzebny do obsługi relacji i związanych z nią obowiązków.",
              "Dokumentacja podatkowa i księgowa jest przechowywana przez 10 lat, o ile nie obowiązują dalsze wymogi prawne.",
              "Logi techniczne dostawcy hostingu są przechowywane zgodnie z politykami i ustawieniami Cloudflare dla używanego planu.",
            ],
          },
          {
            heading: "Dobrowolność podania danych",
            text: [
              "Do przeglądania strony nie jest konieczne podawanie danych osobowych.",
              "Podanie danych w celu kontaktu z firmą jest dobrowolne. Bez odpowiednich danych kontaktowych możemy nie być w stanie odpowiedzieć na zapytanie.",
              "Niektóre dane mogą być konieczne do zawarcia i obsługi ewentualnego zakupu; bez nich winnica może nie być w stanie go zrealizować.",
              "Dane wymagane przepisami podatkowymi są obowiązkowe w przypadkach przewidzianych prawem.",
            ],
          },
          {
            heading: "Zautomatyzowane decyzje",
            text: [
              "Nie stosujemy zautomatyzowanego podejmowania decyzji, w tym profilowania, w rozumieniu art. 22 RODO.",
            ],
          },
          {
            heading: "Twoje prawa",
            text: [
              "Możesz zażądać dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, sprzeciwu oraz, jeśli ma to zastosowanie, przenoszenia danych.",
              "Możesz również wycofać zgodę, jeżeli przetwarzanie opiera się na zgodzie, bez wpływu na zgodność z prawem przetwarzania sprzed jej wycofania. Aby skorzystać ze swoich praw, napisz na adres [aziendacarcioffi@gmail.com](mailto:aziendacarcioffi@gmail.com): odpowiemy w ciągu miesiąca, z zastrzeżeniem przedłużeń przewidzianych prawem.",
              "Masz prawo wniesienia skargi do włoskiego organu ochrony danych (Garante per la protezione dei dati personali), którego dane kontaktowe są dostępne na stronie [www.garanteprivacy.it](https://www.garanteprivacy.it).",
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
              "Możemy aktualizować niniejszą informację w związku ze zmianami prawa lub strony. Obowiązuje wersja opublikowana na tej stronie.",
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
            heading: "Brak śledzenia i profilowania",
            text: [
              "Ta strona nie używa plików cookie do profilowania ani reklamowych, narzędzi statystycznych lub analitycznych, pikseli śledzących ani podobnych narzędzi.",
              "Nie wyświetlamy ogólnego banera cookies, ponieważ przed interakcją użytkownika nie ładujemy plików cookie ani narzędzi nietechnicznych. Strona zapisuje w przeglądarce wyłącznie preferencję dotyczącą języka. Po dobrowolnym załadowaniu Google Maps Google może ustawiać pliki cookie stron trzecich zgodnie z własnymi warunkami.",
            ],
          },
          {
            heading: "Preferencja języka (localStorage)",
            text: [
              "W localStorage zapisujemy jedną informację techniczną o nazwie vendita-vini-lang: wybrany język spośród it, en i pl. Dzięki niej strona wyświetla się w preferowanym języku i pozostaje do momentu wyczyszczenia danych przeglądarki. To preferencja techniczna wymagana przez funkcję wyboru języka i nie wymaga zgody; wartość jest zapisywana tylko wtedy, gdy wybierzesz język.",
            ],
          },
          {
            heading: "Google Maps",
            text: [
              "Mapa w sekcji Kontakt jest osadzona z Google Maps, ale nie ładuje się przy otwarciu strony: pojawia się dopiero po kliknięciu „Pokaż mapę”. Przed kliknięciem przeglądarka nie łączy się z Google Maps i nie są ładowane żadne treści Google.",
              "Dopiero po kliknięciu przeglądarka łączy się z Google i ładuje mapę; Google może używać plików cookie i przetwarzać dane osobowe, takie jak adres IP, zgodnie z własną [polityką prywatności](https://policies.google.com/privacy) i [polityką cookies](https://policies.google.com/technologies/cookies). Mapa nie ładuje się automatycznie po odświeżeniu strony: wymagane jest ponowne kliknięcie.",
            ],
          },
        ],
        table: {
          title: "Podsumowanie plików cookie i localStorage",
          intro:
            "Tabela przedstawia technologie stosowane na stronie. Dla Google Maps nie podajemy nazw ani czasu trwania plików cookie, ponieważ są one ustawiane przez Google i mogą się zmieniać.",
          headers: [
            "Nazwa lub technologia",
            "Typ",
            "Dostawca",
            "Cel",
            "Czas trwania",
            "Warunki użycia / zgoda",
          ],
          rows: [
            [
              "vendita-vini-lang",
              "Techniczny localStorage",
              "Ta strona (Carcioffi)",
              "Zapisuje wybrany język: it, en lub pl",
              "Do usunięcia danych przeglądarki",
              "Nie jest wymagana dla tej preferencji technicznej",
            ],
            [
              "Pliki cookie Google Maps (nazwy i czasy trwania zmienne)",
              "Pliki cookie stron trzecich",
              "Google",
              "Wyświetlanie mapy, bezpieczeństwo i preferencje; inne cele zgodnie z polityką Google",
              "Ustawiane przez Google; czas trwania zmienny",
              "Tylko po kliknięciu „Pokaż mapę”; przed kliknięciem brak żądań",
            ],
          ],
        },
        closingBlocks: [
          {
            heading: "Techniczne logi serwera",
            text: [
              "Dostawca hostujący stronę (Cloudflare) może rejestrować dane techniczne niezbędne do świadczenia i zabezpieczenia usługi, takie jak adres IP, data, godzina i żądana strona. Logi te są przechowywane zgodnie z politykami i ustawieniami Cloudflare dla używanego planu. Nie wykorzystujemy ich do profilowania użytkownika.",
            ],
          },
          {
            heading: "Zarządzanie plikami cookie i danymi przeglądarki",
            text: [
              "Możesz usunąć pliki cookie i localStorage w ustawieniach przeglądarki: język wróci do wartości domyślnej (włoski). Zablokowanie plików cookie stron trzecich uniemożliwia załadowanie mapy.",
              "Opcje te znajdują się zwykle w sekcjach „Prywatność” lub „Pliki cookie” w ustawieniach Chrome, Safari, Firefox i Edge. W przypadku Google możesz również zapoznać się z jego [polityką cookies](https://policies.google.com/technologies/cookies).",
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
