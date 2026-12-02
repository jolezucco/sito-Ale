import { existsSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { site, whatsappLink } from "@/config/site";
import { wines, winesWithDetail } from "@/config/wines";
import { translations } from "@/i18n/translations";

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

  it("labels every wine type in both languages", () => {
    for (const wine of wines) {
      expect(translations.it.wines.types[wine.type].length).toBeGreaterThan(0);
      expect(translations.en.wines.types[wine.type].length).toBeGreaterThan(0);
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
      "robi",
      "generale",
      "punto-fermo",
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
