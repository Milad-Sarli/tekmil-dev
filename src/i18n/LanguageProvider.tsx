import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ar } from "./ar";
import { LanguageContext, type LanguageContextValue } from "./context";
import { en } from "./en";
import { fa } from "./fa";
import { readInitialLang, STORAGE_KEY } from "./lang";
import type { Lang, Messages } from "./types";

const MESSAGES: Record<Lang, Messages> = { en, ar, fa };

function applyDocumentLang(lang: Lang, messages: Messages) {
  const dir = lang === "en" ? "ltr" : "rtl";
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;
  document.title = messages.meta.title;
  const description = document.querySelector('meta[name="description"]');
  description?.setAttribute("content", messages.meta.description);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang);
  const t = MESSAGES[lang];
  const dir = lang === "en" ? "ltr" : "rtl";

  useEffect(() => {
    applyDocumentLang(lang, t);
  }, [lang, t]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      dir,
      t,
      setLang: (next) => {
        setLangState(next);
        window.localStorage.setItem(STORAGE_KEY, next);
        const url = new URL(window.location.href);
        url.searchParams.set("lang", next);
        window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
      },
    }),
    [dir, lang, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
