import { useLanguage } from "@/i18n/LanguageContext";

import { Reveal } from "./Reveal";

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section
      id="azienda"
      aria-labelledby="about-title"
      className="border-b border-border/60 bg-cream"
    >
      <div className="container-site py-10 md:py-14">
        <Reveal className="mx-auto max-w-4xl text-center">
          {/* TESTO FORNITO DA ALE — modifica in src/i18n/translations.ts (about.title, about.body) */}
          <h2 id="about-title" className="text-3xl font-bold italic text-bordeaux md:text-4xl">
            {t.about.title}
          </h2>
          <p className="mx-auto mt-3 max-w-[54ch] text-base leading-relaxed text-muted-foreground md:max-w-none">
            {t.about.body}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
