import { Link } from "@tanstack/react-router";
import { Wine as WineGlass } from "lucide-react";

import { GlassIcon, WineCardGlass } from "@/components/site/wineGlass";
import type { Wine } from "@/config/wines";
import { useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

/**
 * Card di presentazione di un vino. Nessun pulsante d'acquisto: solo presentazione.
 */

type CardProps = { wine: Wine };

// Base condivisa: stessa altezza, angoli, microanimazioni (hover su desktop, tocco su mobile)
const base =
  "group relative h-[28rem] overflow-hidden rounded-2xl transition-all duration-500 ease-out active:scale-[0.985] md:hover:-translate-y-1.5 md:hover:shadow-lift";

function Bottle({
  wine,
  className,
  imgClassName,
}: {
  wine: Wine;
  className?: string;
  imgClassName?: string;
}) {
  const { lang } = useLanguage();
  return (
    <div className={cn("flex min-h-0 items-center justify-center", className)}>
      {/* IMMAGINE BOTTIGLIA — percorso in src/config/wines.ts */}
      <img
        src={wine.image}
        alt={wine.alt[lang]}
        loading="lazy"
        decoding="async"
        width={240}
        height={720}
        className={cn(
          "h-full w-auto max-w-full object-contain transition-transform duration-700 ease-out md:group-hover:-translate-y-1 md:group-hover:scale-[1.03]",
          imgClassName,
        )}
      />
    </div>
  );
}

function TypeTag({
  wine,
  className,
  iconClassName,
}: {
  wine: Wine;
  className?: string;
  iconClassName?: string;
}) {
  const { t } = useLanguage();
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em]",
        className,
      )}
    >
      {wine.detail?.glassImage ? (
        <img
          src={wine.detail.glassImage}
          alt=""
          aria-hidden="true"
          width={92}
          height={160}
          className={cn("h-5 w-auto shrink-0 object-contain", iconClassName)}
        />
      ) : (
        <WineGlass className={cn("h-4 w-4", iconClassName)} aria-hidden="true" strokeWidth={1.6} />
      )}
      {t.wines.types[wine.type]}
    </span>
  );
}

/** Fondo crema, testo allineato a sinistra */
function LinoCard({ wine }: CardProps) {
  const { lang } = useLanguage();
  // Questi vini hanno un'icona bicchiere con posizione/dimensione dedicata.
  const isCustom =
    wine.id === "robi" ||
    wine.id === "generale" ||
    wine.id === "punto-fermo" ||
    wine.id === "prima-luna";
  const besideBottle = wine.id === "punto-fermo" || wine.id === "prima-luna";
  return (
    <article className={cn(base, "flex flex-col bg-cream p-6 shadow-soft")}>
      {besideBottle ? (
        <div className="flex min-h-0 flex-1 items-end justify-center gap-5">
          <Bottle wine={wine} className="h-full" />
          <GlassIcon wine={wine} size={96} className="mb-2" />
        </div>
      ) : (
        <Bottle wine={wine} className="h-full flex-1" />
      )}
      {isCustom ? (
        <WineCardGlass wine={wine} />
      ) : (
        <div className="mt-5 border-t border-border pt-4">
          <TypeTag wine={wine} className="text-muted-foreground" />
          <h3 className="mt-2 text-3xl text-foreground">{wine.name}</h3>
          <p className="mt-0.5 text-sm text-muted-foreground">{wine.subtitle[lang]}</p>
        </div>
      )}
    </article>
  );
}

export function WineCard({ wine }: CardProps) {
  if (wine.detail) {
    return (
      <Link
        to="/vini/$wineId"
        params={{ wineId: wine.id }}
        className="block rounded-2xl focus-visible:outline-none"
      >
        <LinoCard wine={wine} />
      </Link>
    );
  }
  return <LinoCard wine={wine} />;
}
