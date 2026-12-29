import { CONTACT_EMAIL } from "../data";
import { useLanguage } from "../i18n/context";
import { sectionHref } from "../paths";

export function Hero() {
  const { lang, t } = useLanguage();

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16 lg:pb-28 lg:pt-20">
        <div>
          <p className="kicker">{t.hero.kicker}</p>
          <h1 className="display mt-5 max-w-3xl text-[2.6rem] leading-[1.05] text-[var(--color-paper)] sm:text-6xl lg:text-[4.35rem]">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-[var(--color-muted)] sm:text-lg">
            {t.hero.body}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-primary">
              {t.cta.startProject}
            </a>
            <a href={sectionHref(lang, "#work", true)} className="btn btn-ghost">
              {t.cta.selectedWork}
            </a>
          </div>
          <p className="mt-6 font-mono text-xs tracking-[0.08em] text-[var(--color-muted)]">
            {t.hero.directLine} ·{" "}
            <a className="text-[var(--color-amber-2)] hover:underline" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>

        <aside className="relative rounded-2xl border border-[var(--color-line)] bg-[rgb(22_24_20_/_0.78)] p-5 shadow-[0_24px_80px_rgb(0_0_0_/_0.28)]">
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="kicker">{t.hero.stackKicker}</p>
            <span className="font-mono text-[0.68rem] tracking-[0.14em] text-[var(--color-emerald)]">
              {t.hero.production}
            </span>
          </div>
          <ol className="space-y-2">
            {t.hero.layers.map((layer, index) => (
              <li
                key={layer.label}
                className="flex items-center justify-between gap-3 rounded-xl border border-[var(--color-line)] bg-[rgb(11_12_10_/_0.55)] px-4 py-3"
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-[0.68rem] text-[var(--color-amber)]">
                    0{index + 1}
                  </span>
                  <span className="text-sm text-[var(--color-paper)]">{layer.label}</span>
                </span>
                <span className="font-mono text-[0.72rem] text-[var(--color-muted)]">
                  {layer.value}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm leading-6 text-[var(--color-muted)]">{t.hero.stackNote}</p>
        </aside>
      </div>
    </section>
  );
}
