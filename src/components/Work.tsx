import { useMemo, useRef, useState } from "react";
import { PROJECTS, WORK_FILTER_IDS, type ProjectId, type WorkFilter } from "../data";
import { useLanguage } from "../i18n/context";
import { ProjectModal } from "./ProjectModal";
import { ProjectPreview } from "./ProjectPreview";

export function Work() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<WorkFilter>("all");
  const [activeId, setActiveId] = useState<ProjectId | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  function closeModal() {
    setActiveId(null);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }

  const visible = useMemo(
    () => (filter === "all" ? PROJECTS : PROJECTS.filter((project) => project.category === filter)),
    [filter],
  );

  const active = PROJECTS.find((project) => project.id === activeId) ?? null;

  return (
    <section id="work" className="border-t border-[var(--color-line)]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="kicker">{t.work.kicker}</p>
          <h2 className="display mt-3 text-4xl text-[var(--color-paper)] sm:text-5xl">
            {t.work.title}
          </h2>
          <p className="mt-4 text-[var(--color-muted)]">{t.work.body}</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label={t.a11y.filterWork}>
          {WORK_FILTER_IDS.map((id) => {
            const selected = filter === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={`min-h-11 rounded-full border px-4 py-2 text-sm transition ${
                  selected
                    ? "border-[var(--color-amber)] bg-[rgb(224_164_90_/_0.12)] text-[var(--color-amber-2)]"
                    : "border-[var(--color-line)] text-[var(--color-muted)] hover:text-[var(--color-paper)]"
                }`}
                onClick={() => setFilter(id)}
              >
                {t.work.filters[id]}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((project) => {
            const copy = t.work.projects[project.id];
            return (
              <article
                key={project.id}
                className="flex flex-col rounded-2xl border border-[var(--color-line)] bg-[rgb(22_24_20_/_0.55)] p-4"
              >
                <ProjectPreview project={project} />
                <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-[0.68rem] tracking-[0.14em] text-[var(--color-amber)]">
                      {t.work.categories[project.category]}
                    </p>
                    {project.privateClient ? (
                      <span className="rounded-full border border-[var(--color-line)] px-2 py-0.5 font-mono text-[0.62rem] tracking-[0.12em] text-[var(--color-muted)]">
                        {t.work.privateClient}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-2 text-xl text-[var(--color-paper)]">{copy.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-[var(--color-muted)]">
                    {copy.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="btn btn-ghost min-h-11 px-3 text-sm"
                      onClick={(event) => {
                        triggerRef.current = event.currentTarget;
                        setActiveId(project.id);
                      }}
                    >
                      {t.cta.viewArchitecture}
                    </button>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary min-h-11 px-3 text-sm"
                      >
                        {t.cta.liveSite}
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <ProjectModal project={active} onClose={closeModal} />
    </section>
  );
}
