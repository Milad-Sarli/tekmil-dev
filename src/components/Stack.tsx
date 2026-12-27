import { STACK_IDS } from "../data";
import { useLanguage } from "../i18n/context";

export function Stack() {
  const { t } = useLanguage();

  return (
    <section id="stack" className="border-t border-[var(--color-line)]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="kicker">{t.stack.kicker}</p>
          <h2 className="display mt-3 text-4xl text-[var(--color-paper)] sm:text-5xl">
            {t.stack.title}
          </h2>
          <p className="mt-4 text-[var(--color-muted)]">{t.stack.body}</p>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {STACK_IDS.map((id, index) => {
            const item = t.stack.items[id];
            return (
              <article
                key={id}
                className="rounded-2xl border border-[var(--color-line)] bg-[rgb(22_24_20_/_0.45)] px-5 py-5"
              >
                <p className="font-mono text-[0.68rem] tracking-[0.16em] text-[var(--color-amber)]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-lg text-[var(--color-paper)]">{item.name}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">{item.note}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
