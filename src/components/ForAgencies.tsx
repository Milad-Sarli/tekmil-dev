import { useLanguage } from "../i18n/context";

export function ForAgencies() {
  const { t } = useLanguage();

  return (
    <section id="agencies" className="border-t border-[var(--color-line)]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="kicker">{t.agencies.kicker}</p>
          <h2 className="display mt-3 text-4xl text-[var(--color-paper)] sm:text-5xl">
            {t.agencies.title}
          </h2>
          <p className="mt-4 text-[var(--color-muted)]">{t.agencies.body}</p>
        </div>
        <ul className="mt-10 grid gap-3 md:grid-cols-2">
          {t.agencies.points.map((point) => (
            <li
              key={point}
              className="rounded-2xl border border-[var(--color-line)] bg-[rgb(22_24_20_/_0.55)] px-5 py-5 text-sm leading-6 text-[var(--color-paper)]"
            >
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
