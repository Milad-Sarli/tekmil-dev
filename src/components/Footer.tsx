import { CONTACT_EMAIL, NAV_HREFS } from "../data";
import { useLanguage } from "../i18n/context";
import { Mark } from "./Mark";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-[var(--color-line)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div>
          <a href="#top" className="flex items-center gap-2.5 text-[var(--color-paper)]">
            <Mark className="h-7 w-7 text-[var(--color-amber)]" />
            <span className="display text-xl">Tekmil</span>
          </a>
          <p className="mt-3 max-w-sm text-sm text-[var(--color-muted)]">{t.footer.blurb}</p>
        </div>
        <div className="flex flex-col text-sm text-[var(--color-muted)]">
          <a href="https://tekmil.dev" className="inline-flex min-h-11 items-center hover:text-[var(--color-paper)]">
            tekmil.dev
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-11 items-center hover:text-[var(--color-paper)]">
            {CONTACT_EMAIL}
          </a>
        </div>
        <nav className="flex flex-wrap gap-x-5 text-sm text-[var(--color-muted)]" aria-label={t.a11y.footerNav}>
          {NAV_HREFS.map((link) => (
            <a key={link.href} href={link.href} className="inline-flex min-h-11 items-center hover:text-[var(--color-paper)]">
              {t.nav[link.key]}
            </a>
          ))}
        </nav>
      </div>
      <div className="border-t border-[var(--color-line)]">
        <p className="mx-auto max-w-6xl px-5 py-5 font-mono text-xs tracking-[0.08em] text-[var(--color-muted)] sm:px-8">
          {t.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
