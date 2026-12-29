import { isLang } from "../paths";
import type { Lang } from "./types";

export const STORAGE_KEY = "tekmil_lang";

export function redirectLegacyLang(): boolean {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  const query = params.get("lang");
  if (!isLang(query)) return false;

  params.delete("lang");
  const { pathname, hash } = window.location;
  const parts = pathname.split("/").filter(Boolean);
  const rest = parts[0] === "ar" || parts[0] === "fa" || parts[0] === "en" ? parts.slice(1) : parts;
  const suffix = rest.length > 0 ? `${rest.join("/")}/` : "";
  const nextPath = query === "en" ? `/${suffix}` : `/${query}/${suffix}`;
  const search = params.toString();
  const next = `${nextPath}${search ? `?${search}` : ""}${hash}`;
  if (`${pathname}${window.location.search}${hash}` === next) return false;
  window.location.replace(next);
  return true;
}

export function rememberLang(lang: Lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* ignore quota / private mode */
  }
}
