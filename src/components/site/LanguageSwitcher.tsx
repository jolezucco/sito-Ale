import { ChevronDown } from "lucide-react";

import { useLanguage } from "@/i18n/LanguageContext";
import { LANGS, type Lang } from "@/i18n/translations";
import { cn } from "@/lib/utils";

const LANGUAGE_NAMES: Record<Lang, string> = {
  it: "Italiano",
  en: "English",
  pl: "Polski",
};

export function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();

  return (
    <>
      {/* Smartphone: tendina compatta per non allargare l'header */}
      <div className="relative shrink-0 md:hidden">
        <select
          value={lang}
          onChange={(event) => setLang(event.target.value as Lang)}
          aria-label={t.langLabel}
          className="h-10 appearance-none rounded-full border border-border bg-card pl-3.5 pr-7 text-xs font-semibold tracking-[0.14em] text-foreground shadow-soft transition-colors focus-visible:border-vine focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vine/40"
        >
          {LANGS.map((code) => (
            <option key={code} value={code} lang={code}>
              {code.toUpperCase()}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
        />
      </div>

      {/* Tablet e desktop: tre pulsanti */}
      <div
        role="group"
        aria-label={t.langLabel}
        className="hidden shrink-0 items-center rounded-full border border-border bg-card p-0.5 shadow-soft md:flex"
      >
        {LANGS.map((code) => {
          const active = code === lang;
          return (
            <button
              key={code}
              type="button"
              lang={code}
              aria-pressed={active}
              aria-label={LANGUAGE_NAMES[code]}
              onClick={() => setLang(code)}
              className={cn(
                "inline-flex h-10 min-w-11 items-center justify-center rounded-full px-2.5 text-xs font-semibold tracking-[0.14em] transition-colors duration-300",
                active
                  ? "bg-vine text-primary-foreground"
                  : "text-muted-foreground hover:bg-cream hover:text-foreground",
              )}
            >
              {code.toUpperCase()}
            </button>
          );
        })}
      </div>
    </>
  );
}
