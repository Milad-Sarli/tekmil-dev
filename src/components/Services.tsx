import { SERVICE_IDS } from "../data";
import { useLanguage } from "../i18n/context";

export function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="border-t border-[var(--color-line)]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="kicker">{t.services.kicker}</p>
          <h2 className="display mt-3 text-4xl text-[var(--color-paper)] sm:text-5xl">
            {t.services.title}
          </h2>
          <p className="mt-4 text-[var(--color-muted)]">{t.services.body}</p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {SERVICE_IDS.map((id) => {
            const service = t.services.items[id];
            return (
              <article
                key={id}
                className="rounded-2xl border border-[var(--color-line)] bg-[rgb(22_24_20_/_0.55)] p-6 sm:p-7"
              >
                <p className="font-mono text-xs tracking-[0.16em] text-[var(--color-amber)]">
                  {service.index}
                </p>
                <h3 className="mt-4 text-xl text-[var(--color-paper)]">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">
                  {service.summary}
                </p>
                <ul className="mt-5 space-y-2">
                  {service.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm text-[var(--color-paper)]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-emerald)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
