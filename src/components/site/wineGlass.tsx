import { SparklingGlassIcon } from "@/components/site/icons";
import type { Wine, WineDetail } from "@/config/wines";
import { useLanguage } from "@/i18n/LanguageContext";

/**
 * Icona bicchiere: posizione e dimensione per singolo vino.
 *
 * Card (WineCardGlass):
 *  - prima-luna, punto-fermo: bicchiere accanto alla bottiglia, base allineata
 *  - robi: icona grande in alto a destra
 *  - generale: icona sulla linea divisoria, testo centrato
 *
 * Pagina vino (WineGlassHeader):
 *  - corla: icona grande a sinistra del titolo
 *  - bianco-perla: icona grande a destra del titolo
 *  - generale: icona grande in alto a destra
 * Tutti gli altri vini usano il layout originale.
 */

type Layout = "default" | "left-title" | "right-title" | "big-right";

const LAYOUT: Record<string, Layout> = {
  corla: "left-title",
  "bianco-perla": "right-title",
  generale: "big-right",
};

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

/** Card: solo Robi (icona in alto a destra) e Il Generale (icona sulla linea). */
export function WineCardGlass({ wine }: { wine: Wine }) {
  const { lang, t } = useLanguage();
  const type = t.wines.types[wine.type];
  const tag = "text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground";

  if (wine.id === "robi") {
    return (
      <div className="mt-5 border-t border-border pt-4">
        <GlassIcon wine={wine} size={56} className="absolute right-5 top-5" />
        <div className={tag}>{type}</div>
        <h3 className="mt-2 text-3xl text-foreground">{wine.name}</h3>
        <p className="mt-0.5 text-sm text-muted-foreground">{wine.subtitle[lang]}</p>
      </div>
    );
  }

  if (wine.id === "punto-fermo" || wine.id === "prima-luna") {
    return (
      <div className="mt-5 border-t border-border pt-4">
        <div className={tag}>{type}</div>
        <h3 className="mt-2 text-3xl text-foreground">{wine.name}</h3>
        <p className="mt-0.5 text-sm text-muted-foreground">{wine.subtitle[lang]}</p>
      </div>
    );
  }

  return (
    <div className="relative mt-5 border-t border-border pt-12">
      <span className="absolute -top-5 left-1/2 -translate-x-1/2 bg-cream px-2">
        <GlassIcon wine={wine} size={44} />
      </span>
      <div className={`${tag} text-center`}>{type}</div>
      <h3 className="mt-2 text-center text-3xl text-foreground">{wine.name}</h3>
      <p className="mt-0.5 text-center text-sm text-muted-foreground">{wine.subtitle[lang]}</p>
    </div>
  );
}

export function WineGlassHeader({ wine, detail }: { wine: Wine; detail: WineDetail }) {
  const { lang, t } = useLanguage();
  const layout = LAYOUT[wine.id] ?? "default";
  const eyebrow = <span className="eyebrow">{detail.wineTypeLabel[lang]}</span>;
  const subtitle = (
    <p className="mt-2 font-serif text-xl italic text-muted-foreground md:text-2xl">
      {detail.shortDescription[lang]}
    </p>
  );

  if (layout === "left-title") {
    return (
      <div>
        <div className="text-bordeaux">{eyebrow}</div>
        <div className="mt-2 flex items-center gap-4">
          <GlassIcon wine={wine} size={52} />
          <h1 id="wine-detail-title" className="text-5xl text-foreground md:text-6xl">
            {wine.name}
          </h1>
        </div>
        {subtitle}
      </div>
    );
  }

  if (layout === "right-title") {
    return (
      <div>
        <div className="text-bordeaux">{eyebrow}</div>
        <div className="mt-2 flex items-center justify-between gap-4">
          <h1 id="wine-detail-title" className="text-5xl text-foreground md:text-6xl">
            {wine.name}
          </h1>
          <GlassIcon wine={wine} size={52} />
        </div>
        {subtitle}
      </div>
    );
  }

  if (layout === "big-right") {
    return (
      <div className="relative">
        <span className="absolute -top-4 right-0">
          <GlassIcon wine={wine} size={132} />
        </span>
        <div className="relative text-bordeaux">{eyebrow}</div>
        <h1 id="wine-detail-title" className="relative mt-4 text-5xl text-foreground md:text-6xl">
          {wine.name}
        </h1>
        {subtitle}
      </div>
    );
  }

  return (
    <div>
      <div className="inline-flex items-center gap-2.5 text-bordeaux">
        {detail.glassImage ? (
          <img
            src={detail.glassImage}
            alt=""
            aria-hidden="true"
            width={92}
            height={160}
            className="h-7 w-auto shrink-0 object-contain"
          />
        ) : (
          <SparklingGlassIcon
            className="h-5 w-5 shrink-0"
            role="img"
            aria-label={t.wineDetail.sparklingIconLabel}
          />
        )}
        {eyebrow}
      </div>

      <h1 id="wine-detail-title" className="mt-4 text-5xl text-foreground md:text-6xl">
        {wine.name}
      </h1>
      {subtitle}
    </div>
  );
}
