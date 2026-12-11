import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

import { useLanguage } from "@/i18n/LanguageContext";
import { LANGS, type Lang } from "@/i18n/translations";
import { cn } from "@/lib/utils";

/** Nome e bandiera di ogni lingua (file locali in public/images/bandiere). */
const LANGUAGES: Record<Lang, { name: string; flag: string }> = {
  it: { name: "Italiano", flag: "/images/bandiere/it.svg" },
  en: { name: "English", flag: "/images/bandiere/gb.svg" },
  pl: { name: "Polski", flag: "/images/bandiere/pl.svg" },
};

function Flag({ lang, className }: { lang: Lang; className?: string }) {
  return (
    <img
      src={LANGUAGES[lang].flag}
      alt=""
      aria-hidden="true"
      width={640}
      height={480}
      className={cn("w-auto shrink-0 rounded-[3px] ring-1 ring-black/10", className)}
    />
  );
}

export function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Partial<Record<Lang, HTMLButtonElement | null>>>({});
  const listId = useId();

  // Chiusura con un tocco fuori dalla tendina.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // All'apertura il focus va sulla lingua attiva.
  useEffect(() => {
    if (!open) return;
    optionRefs.current[lang]?.focus();
  }, [open, lang]);

  const closeAndFocus = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const focusOption = (code: Lang | undefined) => {
    if (code) optionRefs.current[code]?.focus();
  };

  const moveFocus = (from: Lang, step: number) => {
    const index = LANGS.indexOf(from);
    focusOption(LANGS[(index + step + LANGS.length) % LANGS.length]);
  };

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
    }
  };

  const onOptionKeyDown = (event: KeyboardEvent<HTMLButtonElement>, code: Lang) => {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        moveFocus(code, 1);
        break;
      case "ArrowUp":
        event.preventDefault();
        moveFocus(code, -1);
        break;
      case "Home":
        event.preventDefault();
        focusOption(LANGS[0]);
        break;
      case "End":
        event.preventDefault();
        focusOption(LANGS[LANGS.length - 1]);
        break;
      case "Escape":
        event.preventDefault();
        closeAndFocus();
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        break;
    }
  };

  return (
    <>
      {/* Smartphone: tendina compatta con bandiere */}
      <div ref={rootRef} className="relative shrink-0 md:hidden">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          onKeyDown={onTriggerKeyDown}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? listId : undefined}
          aria-label={`${t.langLabel}: ${LANGUAGES[lang].name}`}
          className={cn(
            "inline-flex h-10 items-center gap-1.5 rounded-full border bg-card pl-2.5 pr-2 text-xs font-semibold tracking-[0.14em] text-foreground shadow-soft transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vine/40",
            open ? "border-vine/50 ring-2 ring-vine/15" : "border-border hover:border-vine/40",
          )}
        >
          <Flag lang={lang} className="h-3.5" />
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "h-3.5 w-3.5 text-muted-foreground transition-transform duration-200",
              open && "rotate-180 text-vine",
            )}
          />
        </button>

        {open && (
          <div
            id={listId}
            role="listbox"
            aria-label={t.langLabel}
            className="absolute right-0 top-full z-50 mt-2 w-44 origin-top-right animate-in rounded-2xl border border-border bg-card p-1.5 shadow-lift fade-in-0 zoom-in-95 slide-in-from-top-1 duration-150"
          >
            {LANGS.map((code) => {
              const active = code === lang;
              return (
                <button
                  key={code}
                  ref={(node) => {
                    optionRefs.current[code] = node;
                  }}
                  type="button"
                  role="option"
                  aria-selected={active}
                  tabIndex={-1}
                  lang={code}
                  onClick={() => {
                    setLang(code);
                    closeAndFocus();
                  }}
                  onKeyDown={(event) => onOptionKeyDown(event, code)}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-xl px-2 py-2 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vine/40",
                    active
                      ? "bg-vine/10 text-foreground"
                      : "text-muted-foreground hover:bg-cream hover:text-foreground",
                  )}
                >
                  <Flag lang={code} className="h-4" />
                  <span className="flex-1 text-sm font-medium">{LANGUAGES[code].name}</span>
                  <Check
                    aria-hidden="true"
                    strokeWidth={2.4}
                    className={cn(
                      "h-3.5 w-3.5 text-vine transition-opacity duration-150",
                      active ? "opacity-100" : "opacity-0",
                    )}
                  />
                </button>
              );
            })}
          </div>
        )}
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
              aria-label={LANGUAGES[code].name}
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
