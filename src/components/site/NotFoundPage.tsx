import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { useLanguage } from "@/i18n/LanguageContext";

import { Footer } from "./Footer";
import { Header } from "./Header";
import { WhatsAppButton } from "./WhatsAppButton";

/** Pagina 404 condivisa dalla rotta /404 (404.html) e dal notFoundComponent del router. */
export function NotFoundPage() {
  const { t } = useLanguage();
  const nf = t.notFound;

  return (
    <div id="top" className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex flex-1 items-center bg-cream">
        <div className="container-site py-16 text-center md:py-24">
          <p className="eyebrow text-bordeaux">{t.tagline}</p>
          <p
            aria-hidden="true"
            className="mt-4 font-serif text-[7rem] font-semibold italic leading-none text-vine/25 md:text-[10rem]"
          >
            404
          </p>
          <h1 className="mt-3 text-4xl text-foreground md:text-5xl">{nf.title}</h1>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
            {nf.description}
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-vine px-7 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-colors duration-300 hover:bg-vine-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vine/40"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {nf.cta}
          </Link>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
