/**
 * ============================================================
 *  I VINI — un unico elenco, nessun codice duplicato
 * ============================================================
 * Per ogni vino puoi cambiare:
 *  - name: nome della bottiglia
 *  - subtitle: nome/tipologia del vino (IT / EN / PL)
 *  - type: "rosso" | "bianco" | "rosato" | "passito"
 *  - image: IMMAGINE DELLA BOTTIGLIA (cartella public/images/bottiglie)
 *  - alt: testo alternativo (IT / EN / PL)
 *  - detail: scheda del vino (attiva la pagina /vini/<id>)
 *
 * La pagina /vini/<id> usa lo stesso identico pattern per tutti i vini:
 * basta compilare `detail`, nessun file nuovo.
 *
 * I testi polacchi (`pl`) sono una prima stesura da far revisionare.
 */

export type WineType = "rosso" | "bianco" | "rosato" | "passito";

export type Localized = { it: string; en: string; pl: string };

export type GrapeVariety = {
  name: string;
  percentage: number;
};

export type SensoryProfile = {
  sweetness: number;
  acidity: number;
  fruitiness: number;
  body: number;
  aroma: number;
};

export type WineDetail = {
  wineTypeLabel: Localized;
  shortDescription: Localized;
  description: Localized;
  servingTemp: string;
  alcohol: string;
  grapes: GrapeVariety[];
  sensory: SensoryProfile;
  pairings: Localized;
  whatsappMessage: Localized;
  /**
   * SCHEDA TECNICA PDF (opzionale) — file in public/schede/
   * Se assente, il pulsante "Scarica la scheda" resta visibile ma inattivo.
   */
  techSheetPdf?: string;
  /**
   * ICONA BICCHIERE (opzionale) — file in public/images/bicchieri/
   * Se assente, viene usato il bicchiere SVG segnaposto.
   */
  glassImage?: string;
  /**
   * INGRANDIMENTO DEL BICCHIERE (opzionale, default 1)
   * Serve per i disegni che hanno molto spazio vuoto attorno al calice
   * (es. bolle che fluttuano in alto): alzando il valore il bicchiere
   * appare della stessa dimensione degli altri, su card e pagina vino.
   */
  glassScale?: number;
};

export type Wine = {
  id: string;
  name: string;
  subtitle: Localized;
  type: WineType;
  image: string;
  alt: Localized;
  detail?: WineDetail;
};

const bottle = (file: string) => `/images/bottiglie/${file}`;

const whatsappMessage = (wineName: string): Localized => ({
  it: `Ciao, vorrei ricevere informazioni su disponibilità, spedizione e prezzo del vino ${wineName}.`,
  en: `Hello, I would like to receive information about availability, shipping and price of ${wineName} wine.`,
  pl: `Cześć, chciałbym otrzymać informacje o dostępności, wysyłce i cenie wina ${wineName}.`,
});

/** Ingrandimento del bicchiere del vino (1 se non specificato). */
export const wineGlassScale = (wine: Wine): number => wine.detail?.glassScale ?? 1;

export const wines: Wine[] = [
  {
    id: "prima-luna",
    name: "Prima Luna",
    subtitle: {
      it: "Vino bianco spumante secco",
      en: "Dry sparkling white wine",
      pl: "Wytrawne białe wino musujące",
    },
    type: "bianco",
    image: bottle("bottiglia-bianco.webp"),
    alt: {
      it: "Bottiglia di Prima Luna, vino bianco spumante secco",
      en: "Bottle of Prima Luna, dry sparkling white wine",
      pl: "Butelka wina Prima Luna, wytrawne białe wino musujące",
    },
    detail: {
      wineTypeLabel: { it: "Vino bianco", en: "White wine", pl: "Białe wino" },
      shortDescription: {
        it: "Vino bianco spumante secco",
        en: "Dry sparkling white wine",
        pl: "Wytrawne białe wino musujące",
      },
      description: {
        it: "Prima Luna è un Ortrugo 100% spumante extra dry, dal colore giallo paglierino scarico con riflessi verdolini e perlage fine. Il profumo è fragrante di fiori bianchi, mela verde, pera e agrumi. Un sorso fresco e sapido, piacevolmente morbido e dal finale pulito.",
        en: "Prima Luna is a 100% Ortrugo extra dry sparkling wine, pale straw yellow with greenish reflections and a fine perlage. The nose is fragrant with white flowers, green apple, pear and citrus. The sip is fresh and savoury, pleasantly soft with a clean finish.",
        pl: "Prima Luna to w 100% wino musujące extra dry z odmiany Ortrugo, o blado-słomkowej barwie z zielonkawymi refleksami i drobnym perlage. Aromat jest świeży, z nutami białych kwiatów, zielonego jabłka, gruszki i cytrusów. W ustach świeże i słone, przyjemnie miękkie, z czystym finiszem.",
      },
      servingTemp: "6–8 °C",
      alcohol: "11% vol",
      grapes: [{ name: "Ortrugo", percentage: 100 }],
      sensory: {
        sweetness: 2,
        acidity: 3,
        fruitiness: 2,
        body: 2,
        aroma: 3,
      },
      pairings: {
        it: "Ideale come aperitivo e in abbinamento a salumi dolci, formaggi freschi, primi e secondi delicati o di pesce.",
        en: "Ideal as an aperitif and paired with sweet cured meats, fresh cheeses, delicate first and second courses or fish dishes.",
        pl: "Idealne jako aperitif oraz w połączeniu z łagodnymi wędlinami, świeżymi serami, delikatnymi pierwszymi i drugimi daniami lub rybami.",
      },
      whatsappMessage: whatsappMessage("Prima Luna"),
      glassImage: "/images/bicchieri/bianco-poche-bolle.webp",
    },
  },
  {
    id: "corla",
    name: "La Corla",
    subtitle: {
      it: "Vino bianco spumante amabile",
      en: "Off-dry sparkling white wine",
      pl: "Półsłodkie białe wino musujące",
    },
    type: "bianco",
    image: bottle("bottiglia-bianco.webp"),
    alt: {
      it: "Bottiglia di La Corla, vino bianco spumante amabile",
      en: "Bottle of La Corla, off-dry sparkling white wine",
      pl: "Butelka wina La Corla, półsłodkie białe wino musujące",
    },
    detail: {
      wineTypeLabel: { it: "Vino bianco", en: "White wine", pl: "Białe wino" },
      shortDescription: {
        it: "Vino bianco spumante amabile",
        en: "Off-dry sparkling white wine",
        pl: "Półsłodkie białe wino musujące",
      },
      description: {
        it: "La Corla è un vino spumante amabile ottenuto da uve Moscato e Malvasia, dal colore giallo paglierino luminoso con riflessi dorati e perlage fine. Il profumo è intenso e aromatico, con note di fior d'arancio, salvia, pesca bianca e albicocca. Un sorso amabile, cremoso, fresco e avvolgente.",
        en: "La Corla is an off-dry sparkling wine made from Moscato and Malvasia grapes, bright straw yellow with golden reflections and a fine perlage. The nose is intense and aromatic, with notes of orange blossom, sage, white peach and apricot. The sip is off-dry, creamy, fresh and enveloping.",
        pl: "La Corla to półsłodkie wino musujące z winogron Moscato i Malvasia, o jasnej słomkowej barwie ze złotymi refleksami i drobnym perlage. Nos jest intensywny i aromatyczny, z nutami kwiatu pomarańczy, szałwii, białej brzoskwini i moreli. W ustach półsłodkie, kremowe, świeże i otulające.",
      },
      servingTemp: "6–8 °C",
      alcohol: "11% vol",
      grapes: [
        { name: "Malvasia", percentage: 50 },
        { name: "Moscato", percentage: 50 },
      ],
      sensory: {
        sweetness: 3,
        acidity: 3,
        fruitiness: 4,
        body: 2,
        aroma: 4,
      },
      pairings: {
        it: "Ideale sia come aperitivo sfizioso sia in abbinamento a formaggi erborinati o stagionati; a fine pasto è perfetto con pasticceria secca, crostate di frutta e dolci lievitati.",
        en: "Ideal both as a tasty aperitif and paired with blue or aged cheeses; at the end of a meal it is perfect with dry pastries, fruit tarts and leavened desserts.",
        pl: "Idealne zarówno jako wykwintny aperitif, jak i w połączeniu z serami pleśniowymi lub dojrzewającymi; na koniec posiłku doskonałe z suchymi wypiekami, owocowymi tartami i ciastami drożdżowymi.",
      },
      whatsappMessage: whatsappMessage("La Corla"),
      glassImage: "/images/bicchieri/bianco-poche-bolle.webp",
    },
  },
  {
    id: "bianco-perla",
    name: "Bianco Perla",
    subtitle: {
      it: "Vino bianco spumante secco",
      en: "Dry sparkling white wine",
      pl: "Wytrawne białe wino musujące",
    },
    type: "bianco",
    image: bottle("bottiglia-bianco.webp"),
    alt: {
      it: "Bottiglia di Bianco Perla, vino bianco spumante secco",
      en: "Bottle of Bianco Perla, dry sparkling white wine",
      pl: "Butelka wina Bianco Perla, wytrawne białe wino musujące",
    },
    detail: {
      wineTypeLabel: { it: "Vino bianco", en: "White wine", pl: "Białe wino" },
      shortDescription: {
        it: "Vino bianco spumante secco",
        en: "Dry sparkling white wine",
        pl: "Wytrawne białe wino musujące",
      },
      description: {
        it: "Bianco Perla è un vino spumante bianco extra dry da uve Ortrugo, Malvasia e Barbera, dal colore giallo paglierino luminoso, con spuma esuberante ed effervescenza vivace e ricca. Il bouquet è elegante, con note di pesca bianca, fiori di campo, salvia e scorza di limone. Un sorso ben equilibrato, dal finale lungo e armonico.",
        en: "Bianco Perla is an extra dry sparkling white wine from Ortrugo, Malvasia and Barbera grapes, bright straw yellow with an exuberant foam and a lively, rich effervescence. The bouquet is elegant, with notes of white peach, wild flowers, sage and lemon zest. The sip is well balanced, with a long and harmonious finish.",
        pl: "Bianco Perla to ekstra wytrawne białe wino musujące z winogron Ortrugo, Malvasia i Barbera, o jasnej słomkowej barwie, z obfitą pianą oraz żywą i bogatą grą bąbelków. Bukiet jest elegancki, z nutami białej brzoskwini, polnych kwiatów, szałwii i skórki cytryny. W ustach dobrze zrównoważone, z długim i harmonijnym finiszem.",
      },
      servingTemp: "6–8 °C",
      alcohol: "11% vol",
      grapes: [
        { name: "Ortrugo", percentage: 80 },
        { name: "Malvasia", percentage: 15 },
        { name: "Barbera", percentage: 5 },
      ],
      sensory: {
        sweetness: 2,
        acidity: 3,
        fruitiness: 3,
        body: 3,
        aroma: 3,
      },
      pairings: {
        it: "Ideale a tutti i pasti con fritture di pesce e verdure, sushi e cucina etnica leggermente speziata, primi piatti ripieni, tartare di pesce e formaggi a crosta fiorita.",
        en: "Ideal throughout the meal with fried fish and vegetables, sushi and lightly spiced ethnic cuisine, filled first courses, fish tartare and soft-rind cheeses.",
        pl: "Idealne do wszystkich posiłków z rybami i warzywami w cieście, sushi i lekko pikantną kuchnią etniczną, faszerowanymi pierwszymi daniami, tatarami z ryb i serami z białą pleśnią.",
      },
      whatsappMessage: whatsappMessage("Bianco Perla"),
      glassImage: "/images/bicchieri/bianco-molte-bolle.webp",
    },
  },
  {
    id: "carciofino",
    name: "Carciofino",
    subtitle: {
      it: "Vino rosato spumante amabile",
      en: "Off-dry sparkling rosé wine",
      pl: "Półsłodkie różowe wino musujące",
    },
    type: "rosato",
    image: bottle("bottiglia-rosato.webp"),
    alt: {
      it: "Bottiglia di Carciofino, vino rosato spumante amabile",
      en: "Bottle of Carciofino, off-dry sparkling rosé wine",
      pl: "Butelka wina Carciofino, półsłodkie różowe wino musujące",
    },
    detail: {
      wineTypeLabel: { it: "Vino rosato", en: "Rosé wine", pl: "Różowe wino" },
      shortDescription: {
        it: "Vino rosato spumante amabile",
        en: "Off-dry sparkling rosé wine",
        pl: "Półsłodkie różowe wino musujące",
      },
      description: {
        it: "Carciofino è un vino spumante rosato ottenuto da uve Barbera vinificate in rosa, dal colore rosa tenue e brillante con riflessi corallo e spuma generosa, dall'effervescenza vivace e fitta. Il profumo è fragrante di fragolina di bosco, lampone, melagrana e rosa canina. Un sorso fresco, vibrante, sapido e piacevolmente dissetante.",
        en: "Carciofino is a sparkling rosé wine made from Barbera grapes vinified as rosé, pale and bright pink with coral reflections and a generous foam, with a lively and dense effervescence. The nose is fragrant with wild strawberry, raspberry, pomegranate and dog rose. The sip is fresh, vibrant, savoury and pleasantly thirst-quenching.",
        pl: "Carciofino to różowe wino musujące z winogron Barbera winifikowanych na różowo, o delikatnej, jasnej różowej barwie z koralowymi refleksami, obfitej pianie oraz żywej i gęstej grze bąbelków. Aromat jest świeży, z nutami poziomki leśnej, maliny, granatu i róży dzikiej. W ustach świeże, żywe, słone i przyjemnie orzeźwiające.",
      },
      servingTemp: "10–12 °C",
      alcohol: "11% vol",
      grapes: [{ name: "Barbera", percentage: 100 }],
      sensory: {
        sweetness: 2,
        acidity: 4,
        fruitiness: 4,
        body: 2,
        aroma: 4,
      },
      pairings: {
        it: "Ideale come aperitivo e a tutti i pasti con salumi, pizza, primi piatti al pomodoro o ai frutti di mare, pesce alla griglia e carni bianche.",
        en: "Ideal as an aperitif and throughout the meal with cured meats, pizza, tomato or seafood first courses, grilled fish and white meats.",
        pl: "Idealne jako aperitif oraz do wszystkich posiłków z wędlinami, pizzą, pierwszymi daniami z pomidorami lub owocami morza, grillowanymi rybami i białym mięsem.",
      },
      whatsappMessage: whatsappMessage("Carciofino"),
      glassImage: "/images/bicchieri/rosato-poche-bolle.webp",
      // Il disegno ha le bolle che fluttuano sopra l'orlo: il calice
      // occupa solo una parte dell'immagine, quindi va ingrandito.
      glassScale: 1.25,
    },
  },
  {
    id: "robi",
    name: "Robi",
    subtitle: {
      it: "Vino rosso spumante amabile",
      en: "Off-dry sparkling red wine",
      pl: "Półsłodkie czerwone wino musujące",
    },
    type: "rosso",
    image: bottle("bottiglia-rosso.webp"),
    alt: {
      it: "Bottiglia di Robi, vino rosso spumante amabile",
      en: "Bottle of Robi, off-dry sparkling red wine",
      pl: "Butelka wina Robi, półsłodkie czerwone wino musujące",
    },
    detail: {
      wineTypeLabel: { it: "Vino rosso", en: "Red wine", pl: "Czerwone wino" },
      shortDescription: {
        it: "Vino rosso spumante amabile",
        en: "Off-dry sparkling red wine",
        pl: "Półsłodkie czerwone wino musujące",
      },
      description: {
        it: "Robi è un vino frizzante dal colore rosso rubino brillante, dal corpo pieno e dal profumo fruttato e intenso. Un sorso vivace e piacevolmente fruttato, ideale per i momenti conviviali e fuori dai pasti.",
        en: "Robi is a sparkling wine with a bright ruby red colour, a full body and an intense, fruity aroma. The sip is lively and pleasantly fruity, ideal for convivial moments and outside meals.",
        pl: "Robi to wino musujące o jasnej rubinowej barwie, pełnym ciele i intensywnym, owocowym aromacie. W ustach żywe i przyjemnie owocowe, idealne na spotkania towarzyskie i poza posiłkami.",
      },
      servingTemp: "10–12 °C",
      alcohol: "12% vol",
      grapes: [
        { name: "Croatina (localmente bonarda)", percentage: 30 },
        { name: "Barbera", percentage: 25 },
        { name: "Ervi", percentage: 40 },
        { name: "Ancellotta", percentage: 5 },
      ],
      sensory: {
        sweetness: 4,
        acidity: 1,
        fruitiness: 3,
        body: 3,
        aroma: 3,
      },
      pairings: {
        it: "Consigliato fuori dai pasti, è ideale per merende con salumi, affettati e formaggi freschi.",
        en: "Recommended outside meals, it is ideal for afternoon snacks with cured meats, cold cuts and fresh cheeses.",
        pl: "Polecane poza posiłkami, idealne na podwieczorek z wędlinami, plastrami mięs i świeżymi serami.",
      },
      whatsappMessage: whatsappMessage("Robi"),
      techSheetPdf: "/schede/scheda-robi.pdf",
      glassImage: "/images/bicchieri/poche-bolle-rosso.webp",
    },
  },
  {
    id: "generale",
    name: "Il Generale",
    subtitle: {
      it: "Vino rosso spumante secco",
      en: "Dry sparkling red wine",
      pl: "Wytrawne czerwone wino musujące",
    },
    type: "rosso",
    image: bottle("bottiglia-rosso.webp"),
    alt: {
      it: "Bottiglia di Il Generale, vino rosso spumante secco",
      en: "Bottle of Il Generale, dry sparkling red wine",
      pl: "Butelka wina Il Generale, wytrawne czerwone wino musujące",
    },
    detail: {
      wineTypeLabel: { it: "Vino rosso", en: "Red wine", pl: "Czerwone wino" },
      shortDescription: {
        it: "Vino rosso spumante secco",
        en: "Dry sparkling red wine",
        pl: "Wytrawne czerwone wino musujące",
      },
      description: {
        it: "Il Generale è un vino frizzante rosso ottenuto da uve Barbera e Croatina, dal colore rosso rubino brillante con riflessi violacei e spuma vivace e briosa. Il profumo è fresco e fragrante, con note di ciliegia, marasca, mora e viola. Un sorso allegro ed equilibrato, sapido e dal finale asciutto e pulito.",
        en: "Il Generale is a sparkling red wine made from Barbera and Croatina grapes, bright ruby red with purple reflections and a lively, sparkling foam. The nose is fresh and fragrant, with notes of cherry, sour cherry, blackberry and violet. The sip is cheerful and balanced, savoury with a dry, clean finish.",
        pl: "Il Generale to czerwone wino musujące z winogron Barbera i Croatina, o jasnej rubinowej barwie z fioletowymi refleksami oraz żywej, radosnej pianie. Aromat jest świeży i pachnący, z nutami wiśni, czereśni, jeżyny i fiołka. W ustach wesołe i zrównoważone, słone, z wytrawnym i czystym finiszem.",
      },
      servingTemp: "10–12 °C",
      alcohol: "12% vol",
      grapes: [
        { name: "Croatina (localmente bonarda)", percentage: 30 },
        { name: "Barbera", percentage: 70 },
      ],
      sensory: {
        sweetness: 2,
        acidity: 2,
        fruitiness: 3,
        body: 3,
        aroma: 3,
      },
      pairings: {
        it: "Ideale a tutti i pasti con salumi tipici, gnocco fritto, primi piatti al ragù, bolliti, grigliate di carne, pizza e formaggi di media stagionatura.",
        en: "Ideal throughout the meal with typical cured meats, fried gnocco, ragù first courses, boiled meats, grilled meat, pizza and medium-aged cheeses.",
        pl: "Idealne do wszystkich posiłków z typowymi wędlinami, smażonym gnocco, pierwszymi daniami z ragù, mięsami z rosołu, grillowanym mięsem, pizzą i średnio dojrzewającymi serami.",
      },
      whatsappMessage: whatsappMessage("Il Generale"),
      glassImage: "/images/bicchieri/poche-bolle-rosso.webp",
    },
  },
  {
    id: "punto-fermo",
    name: "Punto Fermo",
    subtitle: {
      it: "Vino rosso fermo",
      en: "Still red wine",
      pl: "Czerwone wino spokojne",
    },
    type: "rosso",
    image: bottle("bottiglia-rosso.webp"),
    alt: {
      it: "Bottiglia di Punto Fermo, vino rosso fermo",
      en: "Bottle of Punto Fermo, still red wine",
      pl: "Butelka wina Punto Fermo, czerwone wino spokojne",
    },
    detail: {
      wineTypeLabel: { it: "Vino rosso", en: "Red wine", pl: "Czerwone wino" },
      shortDescription: {
        it: "Vino rosso fermo",
        en: "Still red wine",
        pl: "Czerwone wino spokojne",
      },
      description: {
        it: "Punto Fermo è un vino fermo, affinato esclusivamente 12 mesi in acciaio senza passaggi in legno, dal colore rosso rubino intenso con riflessi violacei. Il profumo è avvolgente, con note di prugna, ciliegia, mora e delicate sfumature erbacee. Un sorso morbido, fresco e rotondo, dai tannini vellutati.",
        en: "Punto Fermo is a still wine, aged exclusively for 12 months in steel without any oak ageing, intense ruby red with purple reflections. The nose is enveloping, with notes of plum, cherry, blackberry and delicate herbal hints. The sip is soft, fresh and round, with velvety tannins.",
        pl: "Punto Fermo to wino spokojne, dojrzewające wyłącznie 12 miesięcy w stali, bez kontaktu z drewnem, o intensywnej rubinowej barwie z fioletowymi refleksami. Aromat jest otulający, z nutami śliwki, wiśni, jeżyny i delikatnymi ziołowymi akcentami. W ustach miękkie, świeże i okrągłe, z aksamitnymi taninami.",
      },
      servingTemp: "10–12 °C",
      alcohol: "13% vol",
      grapes: [{ name: "Merlot", percentage: 100 }],
      sensory: {
        sweetness: 1,
        acidity: 2,
        fruitiness: 3,
        body: 3,
        aroma: 4,
      },
      pairings: {
        it: "Ideale con primi piatti al ragù, risotti ai funghi, carni bianche e rosse, arrosti, salumi misti e formaggi di media stagionatura.",
        en: "Ideal with ragù first courses, mushroom risotto, white and red meats, roasts, mixed cured meats and medium-aged cheeses.",
        pl: "Idealne do pierwszych dań z ragù, risotto z grzybami, białego i czerwonego mięsa, pieczeni, mieszanych wędlin i średnio dojrzewających serów.",
      },
      whatsappMessage: whatsappMessage("Punto Fermo"),
      glassImage: "/images/bicchieri/rosso-fermo.webp",
    },
  },
  {
    id: "passito",
    name: "1952",
    subtitle: {
      it: "Vino passito 1952 dolce",
      en: "1952 sweet passito wine",
      pl: "Słodkie wino passito 1952",
    },
    type: "passito",
    image: bottle("bottiglia-passito.webp"),
    alt: {
      it: "Bottiglia di 1952, vino passito dolce",
      en: "Bottle of 1952, sweet passito wine",
      pl: "Butelka wina 1952, słodkie wino passito",
    },
    detail: {
      wineTypeLabel: { it: "Vino passito", en: "Passito wine", pl: "Wino passito" },
      shortDescription: {
        it: "Vino passito 1952 dolce",
        en: "1952 sweet passito wine",
        pl: "Słodkie wino passito 1952",
      },
      description: {
        it: "Il 1952 è un vino passito dolce affinato in botti di rovere, dal colore ambrato intenso e profondo con riflessi mogano. Il bouquet è ricco e complesso, con note di fichi secchi, datteri, agrumi canditi, miele di castagno, vaniglia e spezie dolci. Un sorso vellutato e avvolgente, ben equilibrato dalla freschezza e dal finale lunghissimo.",
        en: "1952 is a sweet passito wine aged in oak barrels, deep and intense amber with mahogany reflections. The bouquet is rich and complex, with notes of dried figs, dates, candied citrus, chestnut honey, vanilla and sweet spices. The sip is velvety and enveloping, well balanced by freshness with a very long finish.",
        pl: "1952 to słodkie wino passito dojrzewające w dębowych beczkach, o głębokiej, intensywnej bursztynowej barwie z mahoniowymi refleksami. Bukiet jest bogaty i złożony, z nutami suszonych fig, daktyli, kandyzowanych cytrusów, miodu kasztanowego, wanilii i słodkich przypraw. W ustach aksamitne i otulające, dobrze zrównoważone świeżością, z bardzo długim finiszem.",
      },
      servingTemp: "12–14 °C",
      alcohol: "15% vol",
      grapes: [{ name: "Uve bianche autoctone", percentage: 100 }],
      sensory: {
        sweetness: 4,
        acidity: 2,
        fruitiness: 4,
        body: 4,
        aroma: 3,
      },
      pairings: {
        it: "Ideale come vino da meditazione o in abbinamento a formaggi erborinati e molto stagionati, foie gras, pasticceria secca alle mandorle e crostate di frutta.",
        en: "Ideal as a meditation wine or paired with blue and very aged cheeses, foie gras, almond pastries and fruit tarts.",
        pl: "Idealne jako wino do medytacji lub w połączeniu z serami pleśniowymi i bardzo dojrzałymi, foie gras, migdałowymi wypiekami i owocowymi tartami.",
      },
      whatsappMessage: whatsappMessage("1952"),
      glassImage: "/images/bicchieri/passito-fermo.webp",
    },
  },
];

/** Usato dai test e dalla UI: verifica che tutti i vini abbiano la scheda completa. */
export const winesWithDetail = wines.filter((wine) => wine.detail !== undefined);
