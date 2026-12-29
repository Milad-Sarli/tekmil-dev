import { useEffect, useState } from "react";
import { NAV_HREFS } from "../data";
import { useLanguage } from "../i18n/context";
import { homePath, sectionHref } from "../paths";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Mark } from "./Mark";

export function Header({
  pathname,
  onHome,
}: {
  pathname: string;
  onHome: boolean;
}) {
  const { lang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 border-b transition-colors duration-200 ${
        scrolled || open
          ? "border-[var(--color-line)] bg-[rgb(11_12_10_/_0.88)] backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-[var(--color-amber)] focus:px-3 focus:py-2 focus:text-[#1a140c]"
      >
        {t.a11y.skip}
      </a>
      <div className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <a href={homePath(lang)} className="flex items-center gap-2.5 text-[var(--color-paper)]">
          <Mark className="h-8 w-8 text-[var(--color-amber)]" />
          <span className="display text-[1.35rem] leading-none tracking-[-0.04em]">Tekmil</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label={t.a11y.primaryNav}>
          {NAV_HREFS.map((link) => (
            <a
              key={link.href}
              href={sectionHref(lang, link.href, onHome)}
              className="text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-paper)]"
            >
              {t.nav[link.key]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher pathname={pathname} />
          <a href={sectionHref(lang, "#contact", onHome)} className="btn btn-primary hidden md:inline-flex">
            {t.cta.startProject}
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-line-strong)] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? t.a11y.closeMenu : t.a11y.openMenu}</span>
            <span className="relative block h-3.5 w-4">
              <span
                className={`absolute start-0 h-px w-4 bg-[var(--color-paper)] transition ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute start-0 top-1.5 h-px w-4 bg-[var(--color-paper)] transition ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute start-0 h-px w-4 bg-[var(--color-paper)] transition ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div id="mobile-nav" className={`lg:hidden ${open ? "block" : "hidden"}`}>
        <nav
          className="border-t border-[var(--color-line)] bg-[var(--color-ink)] px-5 py-6"
          aria-label={t.a11y.mobileNav}
        >
          <div className="mb-4">
            <LanguageSwitcher compact pathname={pathname} />
          </div>
          <div className="flex flex-col gap-1">
            {NAV_HREFS.map((link) => (
              <a
                key={link.href}
                href={sectionHref(lang, link.href, onHome)}
                className="rounded-lg px-2 py-3 text-lg text-[var(--color-paper)]"
                onClick={() => setOpen(false)}
              >
                {t.nav[link.key]}
              </a>
            ))}
            <a
              href={sectionHref(lang, "#contact", onHome)}
              className="btn btn-primary mt-3"
              onClick={() => setOpen(false)}
            >
              {t.cta.startProject}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
