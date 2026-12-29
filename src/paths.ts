import { PROJECTS, type Project, type ProjectId } from "./data";
import { LANGS, type Lang } from "./i18n/types";

export const SITE_URL = "https://tekmil.dev";

export const PROJECT_SLUGS: Record<ProjectId, string> = {
  roham: "roham-crm",
  "kral-mode": "kral-mode",
  "donyaye-bazr": "donyaye-bazr",
  "arezou-home": "arezou-home",
  goglanco: "goglanco",
  mehmankhane: "mehmankhane",
  maktabler: "maktabler",
  "shams-motahar": "shams-motahar",
};

const SLUG_TO_ID = Object.fromEntries(
  Object.entries(PROJECT_SLUGS).map(([id, slug]) => [slug, id]),
) as Record<string, ProjectId>;

export type Route =
  | { kind: "home"; lang: Lang; path: string }
  | { kind: "case"; lang: Lang; path: string; project: Project }
  | { kind: "notFound"; lang: Lang; path: string };

export function isLang(value: string | null | undefined): value is Lang {
  return LANGS.includes(value as Lang);
}

export function dirFor(lang: Lang): "ltr" | "rtl" {
  return lang === "en" ? "ltr" : "rtl";
}

export function localeFor(lang: Lang): string {
  if (lang === "ar") return "ar_AR";
  if (lang === "fa") return "fa_IR";
  return "en_US";
}

export function homePath(lang: Lang): string {
  return lang === "en" ? "/" : `/${lang}/`;
}

export function casePath(lang: Lang, projectId: ProjectId): string {
  const slug = PROJECT_SLUGS[projectId];
  return lang === "en" ? `/work/${slug}/` : `/${lang}/work/${slug}/`;
}

export function sectionHref(lang: Lang, hash: string, onHome: boolean): string {
  const fragment = hash.startsWith("#") ? hash : `#${hash}`;
  return onHome ? fragment : `${homePath(lang)}${fragment}`;
}

export function absoluteUrl(path: string): string {
  return new URL(path, `${SITE_URL}/`).href;
}

export function normalizePath(pathname: string): string {
  const raw = pathname.split("?")[0]?.split("#")[0] || "/";
  const withSlash = raw.startsWith("/") ? raw : `/${raw}`;
  if (withSlash !== "/" && !withSlash.endsWith("/")) return `${withSlash}/`;
  return withSlash;
}

export function parseRoute(pathname: string): Route {
  const path = normalizePath(pathname);
  const parts = path.split("/").filter(Boolean);

  let lang: Lang = "en";
  let rest = parts;
  if (parts[0] === "ar" || parts[0] === "fa") {
    lang = parts[0];
    rest = parts.slice(1);
  }

  if (rest.length === 0) {
    return { kind: "home", lang, path: homePath(lang) };
  }

  if (rest[0] === "work" && rest.length === 2) {
    const projectId = SLUG_TO_ID[rest[1] ?? ""];
    const project = PROJECTS.find((item) => item.id === projectId);
    if (project) {
      return { kind: "case", lang, path: casePath(lang, project.id), project };
    }
  }

  return { kind: "notFound", lang, path };
}

export function switchLangPath(pathname: string, nextLang: Lang): string {
  const route = parseRoute(pathname);
  if (route.kind === "case") return casePath(nextLang, route.project.id);
  return homePath(nextLang);
}

export function alternatePaths(pathname: string): Record<Lang | "x-default", string> {
  const route = parseRoute(pathname);
  if (route.kind === "case") {
    return {
      en: casePath("en", route.project.id),
      ar: casePath("ar", route.project.id),
      fa: casePath("fa", route.project.id),
      "x-default": casePath("en", route.project.id),
    };
  }
  return {
    en: homePath("en"),
    ar: homePath("ar"),
    fa: homePath("fa"),
    "x-default": homePath("en"),
  };
}

export function allIndexablePaths(): string[] {
  const paths = LANGS.map((lang) => homePath(lang));
  for (const lang of LANGS) {
    for (const project of PROJECTS) {
      paths.push(casePath(lang, project.id));
    }
  }
  return paths;
}

export function prerenderTargets(): { url: string; file: string }[] {
  const targets = allIndexablePaths().map((url) => ({
    url,
    file: url === "/" ? "index.html" : `${url.slice(1)}index.html`,
  }));
  targets.push(
    { url: "/404-not-found/", file: "404.html" },
    { url: "/ar/404-not-found/", file: "ar/404.html" },
    { url: "/fa/404-not-found/", file: "fa/404.html" },
  );
  return targets;
}

export function projectById(id: ProjectId): Project {
  const project = PROJECTS.find((item) => item.id === id);
  if (!project) throw new Error(`Unknown project: ${id}`);
  return project;
}

export function relatedProjects(projectId: ProjectId): Project[] {
  const current = PROJECTS.find((project) => project.id === projectId);
  if (!current) return [];
  const same = PROJECTS.filter(
    (project) => project.id !== projectId && project.category === current.category,
  );
  const others = PROJECTS.filter(
    (project) => project.id !== projectId && project.category !== current.category,
  );
  return [...same, ...others].slice(0, 3);
}
