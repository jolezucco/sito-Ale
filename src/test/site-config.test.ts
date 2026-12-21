import { existsSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { site, whatsappLink } from "@/config/site";
import { wines, winesWithDetail } from "@/config/wines";
import { LANGS, translations } from "@/i18n/translations";

/** Percorsi puntati delle chiavi, per confrontare la struttura dei dizionari. */
function keyPaths(value: unknown, prefix = ""): string[] {
  if (!value || typeof value !== "object") return [prefix];
  return Object.entries(value).flatMap(([key, child]) =>
    keyPaths(child, prefix ? `${prefix}.${key}` : key),
  );
}

describe("Translations", () => {
  it("keeps the same keys in every language", () => {
    const reference = keyPaths(translations.it).sort();
    for (const lang of LANGS) {
      expect(keyPaths(translations[lang]).sort(), `chiavi diverse in ${lang}`).toEqual(reference);
    }
  });
});

describe("Privacy and Cookie Policy", () => {
  it("has meta, privacy sections, cookie table and closing blocks in every language", () => {
    for (const lang of LANGS) {
      const legal = translations[lang].legalPage;
      expect(legal.meta.title.trim().length, `${lang}: meta title vuoto`).toBeGreaterThan(0);
      expect(
        legal.meta.description.trim().length,
        `${lang}: meta description vuota`,
      ).toBeGreaterThan(0);
      expect(legal.privacy.blocks.length, `${lang}: sezioni privacy mancanti`).toBeGreaterThan(8);
      expect("updated" in legal.privacy, `${lang}: data aggiornamento non più mostrata`).toBe(
        false,
      );
      expect(legal.cookie.blocks.length, `${lang}: sezioni cookie mancanti`).toBeGreaterThan(0);
      expect(legal.cookie.table.headers).toHaveLength(6);
      expect(legal.cookie.table.rows).toHaveLength(2);
      for (const row of legal.cookie.table.rows) {
        expect(row).toHaveLength(legal.cookie.table.headers.length);
      }
      expect(legal.cookie.closingBlocks.length).toBeGreaterThan(0);
      expect("contents" in legal, `${lang}: indice interno non più previsto`).toBe(false);
      expect(JSON.stringify(legal)).toContain("vendita-vini-lang");
    }
  });

  it("uses the agreed Google Maps notice and links to the Google policy", () => {
    expect(translations.it.contact.mapConsent).toContain(
      "Cliccando verrà caricata una mappa di Google Maps, che potrebbe utilizzare cookie e trattare dati personali.",
    );
    for (const lang of LANGS) {
      expect(translations[lang].contact.mapConsent).toContain(
        "https://policies.google.com/privacy",
      );
      expect(translations[lang].contact.mapConsent).not.toMatch(
        /accetti i cookie di Google|accept Google cookies|akceptujesz pliki cookie Google/,
      );
    }
  });

  it("keeps the Polish tax identifiers and avoids generic Article 28 claims", () => {
    const plLegal = JSON.stringify(translations.pl.legalPage);
    expect(plLegal).toContain("Codice Fiscale (kod identyfikacji podatkowej)");
    expect(plLegal).toContain("Partita IVA (numer VAT)");
    expect(plLegal).not.toMatch(/art\.?\s*28/i);
    const allLegal = LANGS.map((lang) => JSON.stringify(translations[lang].legalPage)).join(" ");
    expect(allLegal).toContain("https://policies.google.com/privacy");
    expect(allLegal).toContain("https://policies.google.com/technologies/cookies");
    expect(allLegal).toContain("https://www.garanteprivacy.it");
  });

  it("names Cloudflare as the hosting provider in every language", () => {
    for (const lang of LANGS) {
      const legal = JSON.stringify(translations[lang].legalPage);
      expect(legal, `${lang}: fornitore di hosting mancante`).toContain("Cloudflare");
      expect(legal, `${lang}: riferimento obsoleto a Vercel`).not.toMatch(/Vercel/i);
    }
  });
});

describe("Not found page", () => {
  it("has localized title, description and call to action in every language", () => {
    for (const lang of LANGS) {
      const nf = translations[lang].notFound;
      expect(nf.metaTitle.trim().length, `${lang}: meta title 404 vuoto`).toBeGreaterThan(0);
      expect(nf.title.trim().length, `${lang}: titolo 404 vuoto`).toBeGreaterThan(0);
      expect(nf.description.trim().length, `${lang}: descrizione 404 vuota`).toBeGreaterThan(0);
      expect(nf.cta.trim().length, `${lang}: CTA 404 vuota`).toBeGreaterThan(0);
    }
  });
});

describe("WhatsApp link", () => {
  it("points to the configured number with the Italian message correctly encoded", () => {
    const link = whatsappLink(translations.it.whatsapp.message);
    expect(link.startsWith(`https://wa.me/${site.contacts.whatsappNumber}?text=`)).toBe(true);
    const text = new URL(link).searchParams.get("text");
    expect(text).toBe("Buongiorno, vorrei ricevere maggiori informazioni sui vostri vini.");
    expect(link).not.toContain(" ");
  });
});

describe("Site configuration", () => {
  it("uses the real contact details, not placeholders", () => {
    expect(site.contacts.whatsappNumber).toBe("393205625491");
    expect(site.contacts.phoneHref).toBe("tel:+393205625491");
    expect(site.contacts.email).toBe("aziendacarcioffi@gmail.com");
    expect(site.contacts.instagramUrl).toBe("https://www.instagram.com/carcioffitaly_");
    expect(site.contacts.address).toContain("Vernasca");
    expect(site.legal.vatNumber).toBe("P.IVA 01803970332");
  });

  it("does not leave placeholder phone numbers or emails in the links", () => {
    const links = [
      site.contacts.whatsappNumber,
      site.contacts.phoneHref,
      site.contacts.instagramUrl,
      site.contacts.googleMapsUrl,
      site.contacts.googleMapsEmbedUrl,
    ];
    for (const link of links) {
      expect(link).not.toMatch(/XXX|esempio|nomeazienda/);
    }
  });
});

describe("Wine selection", () => {
  it("lists the eight wines in the requested order", () => {
    expect(wines.map((w) => w.name)).toEqual([
      "Prima Luna",
      "La Corla",
      "Bianco Perla",
      "Carciofino",
      "Robi",
      "Il Generale",
      "Punto Fermo",
      "1952",
    ]);
  });

  it("labels every wine type in every language", () => {
    for (const wine of wines) {
      for (const lang of LANGS) {
        expect(translations[lang].wines.types[wine.type].length).toBeGreaterThan(0);
      }
    }
  });

  it("translates every wine field in every language", () => {
    for (const wine of wines) {
      const detail = wine.detail;
      expect(detail, `${wine.name} non ha la scheda`).toBeDefined();
      if (!detail) continue;

      const localized = [
        wine.subtitle,
        wine.alt,
        detail.wineTypeLabel,
        detail.shortDescription,
        detail.description,
        detail.pairings,
        detail.whatsappMessage,
      ];

      for (const lang of LANGS) {
        for (const field of localized) {
          expect(field[lang].trim().length, `${wine.name} senza testo ${lang}`).toBeGreaterThan(0);
        }
        expect(detail.whatsappMessage[lang]).toContain(wine.name);
      }
    }
  });

  it("gives every wine a complete detail page", () => {
    expect(winesWithDetail).toHaveLength(wines.length);

    for (const wine of wines) {
      expect(wine.detail, `${wine.name} non ha la scheda`).toBeDefined();
      const detail = wine.detail;
      if (!detail) continue;

      expect(detail.wineTypeLabel.it.length).toBeGreaterThan(0);
      expect(detail.shortDescription.it.length).toBeGreaterThan(0);
      expect(detail.description.it.length).toBeGreaterThan(0);
      expect(detail.description.en.length).toBeGreaterThan(0);
      expect(detail.pairings.it.length).toBeGreaterThan(0);
      expect(detail.grapes.length).toBeGreaterThan(0);
      expect(detail.grapes.reduce((sum, grape) => sum + grape.percentage, 0)).toBe(100);
      expect(
        Object.values(detail.sensory).every(
          (value) => Number.isInteger(value) && value >= 1 && value <= 4,
        ),
      ).toBe(true);
    }
  });

  it("includes Robi detail data with grapes summing to 100% and sensory values in 1-4", () => {
    const robi = wines.find((w) => w.id === "robi");
    expect(robi?.detail).toBeDefined();
    const detail = robi?.detail;
    expect(detail?.servingTemp).toBe("10–12 °C");
    expect(detail?.alcohol).toBe("12% vol");
    expect(detail?.grapes.reduce((sum, g) => sum + g.percentage, 0)).toBe(100);
    expect(detail?.sensory).toEqual({
      sweetness: 4,
      acidity: 1,
      fruitiness: 3,
      body: 3,
      aroma: 3,
    });
    const wa = whatsappLink(detail?.whatsappMessage.it ?? "");
    expect(new URL(wa).searchParams.get("text")).toBe(
      "Ciao, vorrei ricevere informazioni su disponibilità, spedizione e prezzo del vino Robi.",
    );
  });

  it("only links a technical PDF for wine that actually has one", () => {
    const withSheet = wines.filter((wine) => wine.detail?.techSheetPdf);
    expect(withSheet.map((wine) => wine.id)).toEqual(["robi"]);
  });

  it("uses a real glass icon for the wines that have one", () => {
    const withGlass = wines.filter((wine) => wine.detail?.glassImage);
    expect(withGlass.map((wine) => wine.id)).toEqual([
      "prima-luna",
      "corla",
      "bianco-perla",
      "carciofino",
      "robi",
      "generale",
      "punto-fermo",
      "passito",
    ]);

    for (const wine of withGlass) {
      const file = join(
        process.cwd(),
        "public",
        (wine.detail?.glassImage ?? "").replace(/^\//, ""),
      );
      expect(existsSync(file), `manca ${file}`).toBe(true);
    }
  });
});
