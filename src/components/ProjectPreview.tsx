import type { Project } from "../data";
import { useLanguage } from "../i18n/context";

export function ProjectPreview({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const { t } = useLanguage();
  const copy = t.work.projects[project.id];

  return (
    <figure className="overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-ink-2)]">
      <div className="flex items-center gap-2 border-b border-[var(--color-line)] px-3 py-2">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#d27a5a]" />
          <span className="h-2 w-2 rounded-full bg-[var(--color-amber)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--color-emerald)]" />
        </span>
        <span className="ms-1 truncate font-mono text-[0.68rem] tracking-[0.04em] text-[var(--color-muted)]">
          {project.previewHost}
        </span>
      </div>
      <img
        src={project.image}
        alt={`${t.work.previewAlt} ${copy.name}`}
        width={1440}
        height={900}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="aspect-[16/10] w-full object-cover object-top"
      />
    </figure>
  );
}
