import { useEffect, useMemo, type ReactNode } from "react";
import { dirFor } from "../paths";
import { LanguageContext, type LanguageContextValue } from "./context";
import { rememberLang } from "./lang";
import { messagesFor } from "./messages";
import type { Lang } from "./types";

export function LanguageProvider({
  lang,
  children,
}: {
  lang: Lang;
  children: ReactNode;
}) {
  const t = messagesFor(lang);
  const dir = dirFor(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    rememberLang(lang);
  }, [dir, lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      dir,
      t,
    }),
    [dir, lang, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
