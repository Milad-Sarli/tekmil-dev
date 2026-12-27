import { useEffect, useId, useRef } from "react";
import type { Project } from "../data";
import { useLanguage } from "../i18n/context";
import { ProjectPreview } from "./ProjectPreview";

type Props = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: Props) {
  const { t } = useLanguage();
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = [
        ...dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        ),
      ];
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const copy = t.work.projects[project.id];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6">
      <button
        type="button"
        className="absolute inset-0 bg-black/70"
        aria-label={t.a11y.closeProject}
        onClick={onClose}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-t-2xl border border-[var(--color-line)] bg-[var(--color-panel)] p-6 text-start sm:rounded-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="kicker">{t.work.categories[project.category]}</p>
            <h3 id={titleId} className="display mt-2 text-3xl text-[var(--color-paper)]">
              {copy.name}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="btn btn-ghost min-h-10 px-3"
            onClick={onClose}
          >
            {t.cta.close}
          </button>
        </div>

        <div className="mt-5">
          <ProjectPreview project={project} />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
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

        <p className="mt-5 text-[var(--color-muted)]">{copy.summary}</p>

        <div className="mt-6">
          <h4 className="text-sm font-medium text-[var(--color-paper)]">{t.work.architecture}</h4>
          <ul className="mt-3 space-y-2">
            {copy.architecture.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-6 text-[var(--color-muted)]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-amber)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <h4 className="text-sm font-medium text-[var(--color-paper)]">{t.work.stack}</h4>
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
        </div>

        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary mt-8"
          >
            {t.cta.openLive}
          </a>
        ) : null}
      </div>
    </div>
  );
}
