import { ar } from "./ar";
import { en } from "./en";
import { fa } from "./fa";
import type { Lang, Messages } from "./types";

export const MESSAGES: Record<Lang, Messages> = { en, ar, fa };

export function messagesFor(lang: Lang): Messages {
  return MESSAGES[lang];
}
