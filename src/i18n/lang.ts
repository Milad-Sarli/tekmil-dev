import { LANGS, type Lang } from "./types";

export const STORAGE_KEY = "tekmil_lang";

export function isLang(value: string | null): value is Lang {
  return LANGS.includes(value as Lang);
}

export function readInitialLang(): Lang {
  if (typeof window === "undefined") return "en";
  const query = new URLSearchParams(window.location.search).get("lang");
  if (isLang(query)) return query;
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (isLang(stored)) return stored;
  return "en";
}
