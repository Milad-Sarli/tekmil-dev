import { createContext, useContext } from "react";
import type { Lang, Messages } from "./types";

export type LanguageContextValue = {
  lang: Lang;
  dir: "ltr" | "rtl";
  t: Messages;
  setLang: (lang: Lang) => void;
};

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
