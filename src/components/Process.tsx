import { PROCESS_INDEXES } from "../data";
import { useLanguage } from "../i18n/context";

export function Process() {
  const { t } = useLanguage();

  return (
    <section id="process" className="border-t border-[var(--color-line)]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="kicker">{t.process.kicker}</p>
          <h2 className="display mt-3 text-4xl text-[var(--color-paper)] sm:text-5xl">
            {t.process.title}
          </h2>
        </div>

        <ol className="mt-12 grid gap-4 lg:grid-cols-4">
          {PROCESS_INDEXES.map((index) => {
            const step = t.process.steps[index];
            return (
              <li
                key={index}
                className="rounded-2xl border border-[var(--color-line)] bg-[rgb(22_24_20_/_0.45)] p-5"
              >
                <p className="font-mono text-xs tracking-[0.16em] text-[var(--color-amber)]">
                  {index}
                </p>
                <h3 className="mt-4 text-lg text-[var(--color-paper)]">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--color-muted)]">{step.body}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
