import { CONTACT_EMAIL, type Project } from "../data";
import { useLanguage } from "../i18n/context";
import { casePath, homePath, relatedProjects, sectionHref } from "../paths";
import { ProjectPreview } from "../components/ProjectPreview";

export function CaseStudyPage({ project }: { project: Project }) {
  const { lang, t } = useLanguage();
  const copy = t.work.projects[project.id];
  const related = relatedProjects(project.id);

  return (
    <article className="border-t border-[var(--color-line)]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        <nav aria-label={t.caseStudy.breadcrumbWork} className="text-sm text-[var(--color-muted)]">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <a href={homePath(lang)} className="hover:text-[var(--color-paper)]">
                {t.caseStudy.breadcrumbHome}
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <a href={sectionHref(lang, "#work", false)} className="hover:text-[var(--color-paper)]">
                {t.caseStudy.breadcrumbWork}
              </a>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-[var(--color-paper)]">{copy.name}</li>
          </ol>
        </nav>

        <p className="kicker mt-8">{t.work.categories[project.category]}</p>
        <h1 className="display mt-3 max-w-3xl text-4xl text-[var(--color-paper)] sm:text-6xl">
          {copy.name}
        </h1>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.privateClient ? (
            <span className="rounded-full border border-[var(--color-line-strong)] px-3 py-1 font-mono text-[0.68rem] tracking-[0.12em] text-[var(--color-muted)]">
              {t.work.privateClient}
            </span>
          ) : null}
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-[rgb(79_191_154_/_0.35)] px-3 py-1 font-mono text-[0.68rem] tracking-[0.12em] text-[var(--color-emerald)]"
            >
              {t.work.livePrefix} · {project.liveUrl.replace("https://", "")}
            </a>
          ) : null}
        </div>

        <div className="mt-8 max-w-4xl">
          <ProjectPreview project={project} priority />
        </div>

        <section className="mt-10 max-w-3xl">
          <h2 className="text-sm font-medium text-[var(--color-paper)]">{t.caseStudy.overview}</h2>
          <p className="mt-3 text-base leading-7 text-[var(--color-muted)]">{copy.summary}</p>
        </section>

        <section className="mt-10 max-w-3xl">
          <h2 className="text-sm font-medium text-[var(--color-paper)]">{t.work.architecture}</h2>
          <ul className="mt-3 space-y-2">
            {copy.architecture.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-6 text-[var(--color-muted)]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-amber)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-sm font-medium text-[var(--color-paper)]">{t.work.stack}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {copy.stack.map((item) => (
              <span
                key={item}
                className="rounded-full border border-[var(--color-line)] bg-[rgb(11_12_10_/_0.45)] px-3 py-1 font-mono text-xs text-[var(--color-paper)]"
              >
                {item}
              </span>
            ))}
          </div>
        </section>

        <div className="mt-10 flex flex-wrap gap-3">
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
              {t.cta.openLive}
            </a>
          ) : null}
          <a href={sectionHref(lang, "#contact", false)} className="btn btn-ghost">
            {t.cta.startProject}
          </a>
          <a href={sectionHref(lang, "#work", false)} className="btn btn-ghost">
            {t.caseStudy.backToWork}
          </a>
        </div>

        {related.length > 0 ? (
          <section className="mt-16">
            <h2 className="display text-3xl text-[var(--color-paper)]">{t.caseStudy.related}</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              {related.map((item) => {
                const relatedCopy = t.work.projects[item.id];
                return (
                  <li key={item.id}>
                    <a
                      href={casePath(lang, item.id)}
                      className="block rounded-2xl border border-[var(--color-line)] bg-[rgb(22_24_20_/_0.55)] p-5 hover:border-[rgb(224_164_90_/_0.45)]"
                    >
                      <p className="font-mono text-[0.68rem] tracking-[0.14em] text-[var(--color-amber)]">
                        {t.work.categories[item.category]}
                      </p>
                      <h3 className="mt-2 text-xl text-[var(--color-paper)]">{relatedCopy.name}</h3>
                      <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">
                        {relatedCopy.summary}
                      </p>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}

        <p className="mt-12 font-mono text-xs tracking-[0.08em] text-[var(--color-muted)]">
          {t.hero.directLine} ·{" "}
          <a className="text-[var(--color-amber-2)] hover:underline" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </article>
  );
}
