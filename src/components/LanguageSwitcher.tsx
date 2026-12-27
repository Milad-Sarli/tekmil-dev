import { LANGS, type Lang } from "../i18n/types";
import { useLanguage } from "../i18n/context";

const LABELS: Record<Lang, string> = {
  en: "EN",
  ar: "عربي",
  fa: "فارسی",
};

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      className={`inline-flex items-center rounded-full border border-[var(--color-line-strong)] p-0.5 ${
        compact ? "w-full justify-between" : ""
      }`}
      role="group"
      aria-label={t.a11y.language}
    >
      {LANGS.map((item) => {
        const selected = item === lang;
        return (
          <button
            key={item}
            type="button"
            className={`min-h-9 rounded-full px-2 text-[0.7rem] transition sm:px-2.5 sm:text-xs ${
              compact ? "flex-1" : ""
            } ${
              selected
                ? "bg-[rgb(224_164_90_/_0.16)] text-[var(--color-amber-2)]"
                : "text-[var(--color-muted)] hover:text-[var(--color-paper)]"
            }`}
            aria-pressed={selected}
            onClick={() => setLang(item)}
          >
            {LABELS[item]}
          </button>
        );
      })}
    </div>
  );
}
