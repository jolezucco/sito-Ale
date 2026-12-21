import { Fragment, type ReactNode } from "react";

const LINK_PATTERN = /\[([^\]]+)\]\(((?:https?:\/\/|mailto:)[^\s)]+)\)/g;

type InlineLinkTextProps = {
  text: string;
  linkClassName?: string;
};

const DEFAULT_LINK_CLASS =
  "font-medium text-bordeaux underline decoration-bordeaux/30 underline-offset-4 transition-colors hover:text-vine";

/**
 * Rende il testo mantenendo semplici link in sintassi Markdown:
 * [etichetta](https://...) oppure [etichetta](mailto:...)
 */
export function InlineLinkText({ text, linkClassName = DEFAULT_LINK_CLASS }: InlineLinkTextProps) {
  const parts: ReactNode[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(LINK_PATTERN)) {
    const index = match.index ?? 0;
    const [fullMatch, label = "", href = ""] = match;

    if (index > lastIndex) {
      parts.push(<Fragment key={`text-${lastIndex}`}>{text.slice(lastIndex, index)}</Fragment>);
    }

    const isExternal = href.startsWith("http");
    parts.push(
      <a
        key={`link-${index}`}
        href={href}
        className={linkClassName}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {label}
      </a>,
    );

    lastIndex = index + fullMatch.length;
  }

  if (lastIndex < text.length) {
    parts.push(<Fragment key={`text-${lastIndex}`}>{text.slice(lastIndex)}</Fragment>);
  }

  return <>{parts}</>;
}
