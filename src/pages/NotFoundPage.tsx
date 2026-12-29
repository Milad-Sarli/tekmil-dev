import { useLanguage } from "../i18n/context";
import { homePath, sectionHref } from "../paths";

export function NotFoundPage() {
  const { lang, t } = useLanguage();

  return (
    <section className="border-t border-[var(--color-line)]">
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8 lg:py-28">
        <p className="kicker">{t.notFound.kicker}</p>
        <h1 className="display mt-4 text-4xl text-[var(--color-paper)] sm:text-6xl">
          {t.notFound.title}
        </h1>
        <p className="mt-5 text-[var(--color-muted)]">{t.notFound.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={homePath(lang)} className="btn btn-primary">
            {t.notFound.home}
          </a>
          <a href={homePath("en")} className="btn btn-ghost" hrefLang="en" lang="en">
            EN
          </a>
          <a href={homePath("ar")} className="btn btn-ghost" hrefLang="ar" lang="ar">
            {t.notFound.arabic}
          </a>
          <a href={homePath("fa")} className="btn btn-ghost" hrefLang="fa" lang="fa">
            {t.notFound.persian}
          </a>
          <a href={sectionHref(lang, "#work", false)} className="btn btn-ghost">
            {t.notFound.work}
          </a>
        </div>
      </div>
    </section>
  );
}
