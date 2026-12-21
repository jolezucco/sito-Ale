import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { useState, type ReactNode } from "react";

import { site, whatsappLink } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageContext";

import { InstagramIcon, WhatsAppIcon } from "./icons";
import { InlineLinkText } from "./InlineLinkText";
import { Reveal } from "./Reveal";

type ContactItem = {
  label: string;
  value: string;
  href: string;
  icon: ReactNode;
  external?: boolean;
};

export function ContactSection() {
  const { t } = useLanguage();
  const c = site.contacts;
  // La mappa di Google viene caricata solo dopo il clic: prima nessun
  // dato viene inviato a Google e nessun cookie di terze parti viene creato.
  const [mapVisible, setMapVisible] = useState(false);

  const items: ContactItem[] = [
    {
      label: t.contact.whatsapp,
      value: c.whatsappDisplay,
      href: whatsappLink(t.whatsapp.message),
      icon: <WhatsAppIcon className="h-5 w-5" />,
      external: true,
    },
    {
      label: t.contact.email,
      value: c.email,
      href: `mailto:${c.email}`,
      icon: <Mail className="h-5 w-5" aria-hidden="true" strokeWidth={1.7} />,
    },
    {
      label: t.contact.instagram,
      value: c.instagramHandle,
      href: c.instagramUrl,
      icon: <InstagramIcon className="h-5 w-5" />,
      external: true,
    },
    {
      label: t.contact.address,
      value: c.address,
      href: c.googleMapsUrl,
      icon: <MapPin className="h-5 w-5" aria-hidden="true" strokeWidth={1.7} />,
      external: true,
    },
  ];

  return (
    <section
      id="contatti"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden"
    >
      {/* FOTO DI SFONDO DEI CONTATTI — percorso in src/config/site.ts */}
      <img
        src={site.contactImage}
        alt={t.contact.imageAlt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="bg-contact-overlay absolute inset-0 -z-10" aria-hidden="true" />

      <div className="container-site py-16 md:py-24">
        <Reveal className="mx-auto max-w-xl text-center text-on-photo">
          <p className="eyebrow text-mustard">{t.contact.eyebrow}</p>
          <h2 id="contact-title" className="mt-3 text-4xl md:text-6xl">
            {t.contact.title}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-on-photo/85 md:text-lg">{t.contact.subtitle}</p>
        </Reveal>

        <Reveal
          delay={100}
          className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-3xl bg-offwhite shadow-lift md:mt-14"
        >
          <div className="grid lg:grid-cols-[1fr_1.05fr]">
            {/* INFORMAZIONI DI CONTATTO — valori in src/config/site.ts */}
            <ul className="grid gap-3 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-1 lg:content-center lg:p-8">
              {items.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex h-full min-h-[4.5rem] items-center gap-4 rounded-xl border border-border/70 bg-card px-4 py-3.5 transition-all duration-300 hover:border-vine/40 hover:bg-cream active:scale-[0.99]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-vine-deep text-mustard transition-colors duration-300 group-hover:bg-vine">
                      {item.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-medium text-muted-foreground">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block break-words text-[0.97rem] font-semibold leading-snug text-anthracite">
                        {item.value}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-muted-foreground/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-vine"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex flex-col border-t border-border/80 lg:border-l lg:border-t-0">
              {/* MAPPA GOOGLE — caricata solo su clic (nessun cookie prima del consenso).
                  URL in src/config/site.ts (googleMapsEmbedUrl) */}
              {mapVisible ? (
                <iframe
                  src={c.googleMapsEmbedUrl}
                  title={t.contact.mapTitle}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block aspect-[4/3] w-full flex-1 border-0 lg:aspect-auto lg:min-h-[20rem]"
                />
              ) : (
                <div className="flex aspect-[4/3] w-full flex-1 flex-col items-center justify-center gap-3 bg-cream px-6 py-5 text-center lg:aspect-auto lg:min-h-[20rem]">
                  <button
                    type="button"
                    onClick={() => setMapVisible(true)}
                    aria-describedby="map-consent"
                    className="group inline-flex flex-col items-center gap-3 rounded-2xl border-0 bg-transparent p-2 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vine/40"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-vine/25 bg-card text-vine shadow-soft transition-transform duration-300 group-hover:scale-105">
                      <MapPin className="h-5 w-5" aria-hidden="true" strokeWidth={1.7} />
                    </span>
                    <span className="text-sm font-semibold text-vine-deep underline decoration-vine/30 underline-offset-4 transition-colors duration-300 group-hover:decoration-vine">
                      {t.contact.mapShow}
                    </span>
                  </button>
                  <p
                    id="map-consent"
                    className="max-w-[25rem] text-xs leading-relaxed text-muted-foreground"
                  >
                    <InlineLinkText
                      text={t.contact.mapConsent}
                      linkClassName="font-medium text-vine-deep underline decoration-vine/30 underline-offset-4 transition-colors hover:decoration-vine"
                    />
                  </p>
                </div>
              )}
              <a
                href={site.contacts.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-14 items-center justify-center gap-2 bg-vine-deep px-6 py-4 text-sm font-semibold text-on-photo transition-colors duration-300 hover:bg-vine"
              >
                <MapPin className="h-4 w-4 text-mustard" aria-hidden="true" />
                {t.contact.openMaps}
                <ArrowUpRight
                  className="h-4 w-4 opacity-70 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
