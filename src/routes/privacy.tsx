import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { useLanguage } from "@/i18n/LanguageContext";

const TITLE = "Privacy e Cookie — Carcioffi";
const DESCRIPTION =
  "Informativa privacy e cookie policy di Azienda Agricola Carcioffi: dati trattati, lingua salvata nel browser e mappa Google caricata solo dopo un clic.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/privacy" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: LegalPage,
});

function LegalPage() {
  const { t } = useLanguage();
  const lp = t.legalPage;

  return (
    <div id="top">
      <Header />

      <main className="bg-background pb-20 pt-8 md:pb-28 md:pt-12">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <nav aria-label={lp.backHome}>
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-soft transition-colors hover:border-bordeaux/50 hover:text-bordeaux"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {lp.backHome}
              </Link>
            </nav>

            <header className="mt-8">
              <h1 className="text-4xl text-foreground md:text-5xl">{lp.title}</h1>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                {lp.intro}
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {lp.updated}
              </p>
            </header>

            <nav
              aria-label={lp.contents}
              className="mt-8 rounded-2xl border border-border bg-cream p-4 md:p-5"
            >
              <h2 className="eyebrow font-sans text-[0.7rem] text-bordeaux">{lp.contents}</h2>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
                <li>
                  <a
                    href="#privacy"
                    className="text-foreground underline decoration-bordeaux/30 underline-offset-4 transition-colors hover:text-bordeaux"
                  >
                    {lp.privacy.title}
                  </a>
                </li>
                <li>
                  <a
                    href="#cookie"
                    className="text-foreground underline decoration-bordeaux/30 underline-offset-4 transition-colors hover:text-bordeaux"
                  >
                    {lp.cookie.title}
                  </a>
                </li>
              </ul>
            </nav>

            <p className="mt-6 rounded-2xl border border-mustard/40 bg-mustard/10 p-4 text-sm leading-relaxed text-foreground/90 md:p-5">
              {lp.italianPrevails}
            </p>

            <section id="privacy" className="mt-12 scroll-mt-24">
              <h2 className="text-3xl text-foreground md:text-4xl">{lp.privacy.title}</h2>
              <div className="mt-6 space-y-6">
                {lp.privacy.blocks.map((block) => (
                  <article key={block.heading}>
                    <h3 className="text-lg font-semibold text-foreground">{block.heading}</h3>
                    {block.text.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </article>
                ))}
              </div>
            </section>

            <section id="cookie" className="mt-14 scroll-mt-24 border-t border-border pt-12">
              <h2 className="text-3xl text-foreground md:text-4xl">{lp.cookie.title}</h2>
              <div className="mt-6 space-y-6">
                {lp.cookie.blocks.map((block) => (
                  <article key={block.heading}>
                    <h3 className="text-lg font-semibold text-foreground">{block.heading}</h3>
                    {block.text.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
