import { useLanguage } from "@/i18n/LanguageContext";

import { Reveal } from "./Reveal";

/**
 * Sezione "Etichette personalizzate" — sotto il catalogo.
 * FOTO: collage di etichette su fondo verde, dello stesso verde della card (bg-vine).
 * Il riquadro (angoli arrotondati, ombra, spaziatura) è fatto qui in CSS, non nella foto:
 * se cambi il verde della card, rigenera l'immagine con lo stesso colore di sfondo.
 * Per cambiarla basta sostituire public/images/etichette/etichette-personalizzate.webp.
 */
const LABELS_IMAGE = "/images/etichette/etichette-personalizzate.webp";

export function CustomLabels() {
  const { t } = useLanguage();

  return (
    <section id="etichette" aria-labelledby="labels-title" className="bg-cream py-20 md:py-28">
      <div className="container-site">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <Reveal>
            <p className="eyebrow text-bordeaux">{t.labels.eyebrow}</p>
            <h2 id="labels-title" className="mt-4 text-4xl md:text-5xl">
              {t.labels.title}
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">{t.labels.body}</p>
          </Reveal>

          <Reveal delay={120}>
            {/* FOTO TIPI DI ETICHETTE — percorso in cima a questo file.
                Il riquadro è CSS: l'immagine non viene mai tagliata. */}
            <div className="rounded-3xl bg-vine p-3 shadow-soft md:mx-auto md:max-w-sm md:p-4">
              <img
                src={LABELS_IMAGE}
                alt={t.labels.imageAlt}
                loading="lazy"
                decoding="async"
                width={900}
                height={965}
                className="w-full"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
