import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";

import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { InlineLinkText } from "@/components/site/InlineLinkText";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { useLanguage } from "@/i18n/LanguageContext";
import { translations } from "@/i18n/translations";

const IT_META = translations.it.legalPage.meta;

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: IT_META.title },
      { name: "description", content: IT_META.description },
      { property: "og:title", content: IT_META.title },
      { property: "og:description", content: IT_META.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/privacy" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: LegalPage,
});

type LegalBlock = {
  readonly heading: string;
  readonly text: readonly string[];
};

type CookieTableData = {
  readonly title: string;
  readonly intro: string;
  readonly headers: readonly string[];
  readonly rows: readonly (readonly string[])[];
};

function setMetaTag(attribute: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function LegalBlocks({ blocks }: { blocks: readonly LegalBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block) => (
        <article key={block.heading}>
          <h3 className="text-lg font-semibold text-foreground">{block.heading}</h3>
          {block.text.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base"
            >
              <InlineLinkText text={paragraph} />
            </p>
          ))}
        </article>
      ))}
    </div>
  );
}

function CookieTable({ table }: { table: CookieTableData }) {
  return (
    <section aria-labelledby="cookie-table-title" className="mt-8">
      <h3 id="cookie-table-title" className="text-lg font-semibold text-foreground">
        {table.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
        <InlineLinkText text={table.intro} />
      </p>

      {/* Mobile: una scheda per riga, così la tabella resta leggibile senza overflow */}
      <ul className="mt-4 space-y-3 md:hidden">
        {table.rows.map((row, rowIndex) => (
          <li
            key={row[0] ?? rowIndex}
            className="rounded-2xl border border-border bg-card p-4 shadow-soft"
          >
            <dl className="space-y-2.5">
              {table.headers.map((header, index) => (
                <div key={header}>
                  <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {header}
                  </dt>
                  <dd className="mt-0.5 text-sm leading-relaxed text-foreground/90">
                    {row[index] ?? ""}
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>

      {/* Desktop: tabella classica, con scroll interno se lo spazio non basta */}
      <div className="mt-4 hidden overflow-x-auto rounded-2xl border border-border bg-card shadow-soft md:block">
        <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-cream">
              {table.headers.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="px-3 py-3 align-bottom text-xs font-semibold uppercase tracking-[0.1em] text-foreground lg:px-4"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rowIndex) => (
              <tr key={row[0] ?? rowIndex} className="border-t border-border align-top">
                {row.map((cell, index) => {
                  const header = table.headers[index] ?? String(index);
                  return index === 0 ? (
                    <th
                      key={header}
                      scope="row"
                      className="px-3 py-3 font-semibold text-foreground lg:px-4"
                    >
                      {cell}
                    </th>
                  ) : (
                    <td
                      key={header}
                      className="px-3 py-3 leading-relaxed text-muted-foreground lg:px-4"
                    >
                      {cell}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function LegalPage() {
  const { t } = useLanguage();
  const lp = t.legalPage;

  // Titolo e description seguono la lingua scelta lato client.
  useEffect(() => {
    document.title = lp.meta.title;
    setMetaTag("name", "description", lp.meta.description);
    setMetaTag("property", "og:title", lp.meta.title);
    setMetaTag("property", "og:description", lp.meta.description);
  }, [lp.meta.title, lp.meta.description]);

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
            </header>

            <p className="mt-6 rounded-2xl border border-mustard/40 bg-mustard/10 p-4 text-sm leading-relaxed text-foreground/90 md:p-5">
              {lp.italianPrevails}
            </p>

            <section id="privacy" className="mt-12 scroll-mt-24">
              <h2 className="text-3xl text-foreground md:text-4xl">{lp.privacy.title}</h2>
              <div className="mt-6">
                <LegalBlocks blocks={lp.privacy.blocks} />
              </div>
            </section>

            <section id="cookie" className="mt-14 scroll-mt-24 border-t border-border pt-12">
              <h2 className="text-3xl text-foreground md:text-4xl">{lp.cookie.title}</h2>
              <div className="mt-6">
                <LegalBlocks blocks={lp.cookie.blocks} />
              </div>
              <CookieTable table={lp.cookie.table} />
              <div className="mt-8">
                <LegalBlocks blocks={lp.cookie.closingBlocks} />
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
