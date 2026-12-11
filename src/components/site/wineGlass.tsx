import { SparklingGlassIcon } from "@/components/site/icons";
import { wineGlassScale, type Wine, type WineDetail } from "@/config/wines";
import { useLanguage } from "@/i18n/LanguageContext";

/**
 * Icona bicchiere delle schede vino.
 *
 * - Card: bicchiere piccolo accanto alla tipologia, in tutte le card.
 * - Pagina vino: per tutti i vini il bicchiere sta a destra del titolo.
 * Se il vino non ha un'immagine dedicata, viene usato il bicchiere SVG segnaposto.
 * `glassScale` nel config ingrandisce il disegno per allinearlo agli altri.
 */

export function GlassIcon({
  wine,
  size,
  className,
}: {
  wine: Wine;
  size: number | string;
  className?: string;
}) {
  const src = wine.detail?.glassImage;
  const h = typeof size === "number" ? `${size}px` : size;
  if (src) {
    return (
      <img
        src={src}
        alt=""
        aria-hidden="true"
        width={92}
        height={160}
        style={{ height: h, width: "auto" }}
        className={`shrink-0 object-contain${className ? ` ${className}` : ""}`}
      />
    );
  }
  return (
    <SparklingGlassIcon
      style={{ height: h, width: h }}
      className={`shrink-0${className ? ` ${className}` : ""}`}
      aria-hidden="true"
    />
  );
}

export function WineGlassHeader({ wine, detail }: { wine: Wine; detail: WineDetail }) {
  const { lang } = useLanguage();

  return (
    <div>
      <div className="text-bordeaux">
        <span className="eyebrow">{detail.wineTypeLabel[lang]}</span>
      </div>
      <div className="mt-2 flex items-center justify-between gap-4">
        <h1 id="wine-detail-title" className="text-5xl text-foreground md:text-6xl">
          {wine.name}
        </h1>
        <GlassIcon wine={wine} size={52 * wineGlassScale(wine)} />
      </div>
      <p className="mt-2 font-serif text-xl italic text-muted-foreground md:text-2xl">
        {detail.shortDescription[lang]}
      </p>
    </div>
  );
}
