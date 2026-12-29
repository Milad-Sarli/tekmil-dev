import { CONTACT_EMAIL } from "./data";
import { messagesFor } from "./i18n/messages";
import {
  SITE_URL,
  absoluteUrl,
  allIndexablePaths,
  alternatePaths,
  dirFor,
  homePath,
  localeFor,
  parseRoute,
} from "./paths";
import { LANGS, type Lang } from "./i18n/types";

const OG_IMAGE = `${SITE_URL}/og.jpg`;
const GITHUB_URL = "https://github.com/Milad-Sarli";
const X_URL = "https://x.com/JachobSarli";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function jsonLd(data: unknown): string {
  return JSON.stringify(data).replaceAll("<", "\\u003c");
}

function clip(value: string, max = 160): string {
  if (value.length <= max) return value;
  const sliced = value.slice(0, max - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trimEnd()}…`;
}

export function pageTitle(pathname: string): string {
  const route = parseRoute(pathname);
  const t = messagesFor(route.lang);
  if (route.kind === "case") {
    return `${t.work.projects[route.project.id].name} ${t.caseStudy.titleSuffix} | Tekmil`;
  }
  if (route.kind === "notFound") return t.notFound.title;
  return t.meta.title;
}

export function pageDescription(pathname: string): string {
  const route = parseRoute(pathname);
  const t = messagesFor(route.lang);
  if (route.kind === "case") {
    return clip(t.work.projects[route.project.id].summary);
  }
  if (route.kind === "notFound") return t.notFound.body;
  return t.meta.description;
}

function hreflangTags(pathname: string): string {
  const alts = alternatePaths(pathname);
  return (["en", "ar", "fa", "x-default"] as const)
    .map(
      (lang) =>
        `<link rel="alternate" hreflang="${lang}" href="${escapeHtml(absoluteUrl(alts[lang]))}" />`,
    )
    .join("\n    ");
}

function localeAlternates(lang: Lang): string {
  return LANGS.filter((item) => item !== lang)
    .map((item) => `<meta property="og:locale:alternate" content="${localeFor(item)}" />`)
    .join("\n    ");
}

function homeJsonLd(lang: Lang): unknown {
  const t = messagesFor(lang);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#studio`,
        name: "Tekmil",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/favicon.svg`,
        image: OG_IMAGE,
        email: CONTACT_EMAIL,
        description: t.meta.description,
        founder: {
          "@type": "Person",
          name: "Milad Sarli",
          url: GITHUB_URL,
        },
        areaServed: ["AE", "SA", "QA", "KW", "BH", "OM", "EU", "US"],
        knowsLanguage: ["en", "ar", "fa"],
        knowsAbout: [
          "Laravel",
          "Filament",
          "Next.js",
          "SvelteKit",
          "TypeScript",
          "Rust",
          "RTL web development",
        ],
        sameAs: [GITHUB_URL, X_URL],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "Tekmil",
        inLanguage: ["en", "ar", "fa"],
        publisher: { "@id": `${SITE_URL}/#studio` },
      },
    ],
  };
}

function caseJsonLd(pathname: string): unknown {
  const route = parseRoute(pathname);
  if (route.kind !== "case") return null;
  const t = messagesFor(route.lang);
  const copy = t.work.projects[route.project.id];
  const url = absoluteUrl(route.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: copy.name,
        url,
        image: absoluteUrl(route.project.image),
        description: copy.summary,
        creator: { "@id": `${SITE_URL}/#studio` },
        about: copy.stack,
        inLanguage: route.lang,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: t.caseStudy.breadcrumbHome,
            item: absoluteUrl(homePath(route.lang)),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: t.caseStudy.breadcrumbWork,
            item: `${absoluteUrl(homePath(route.lang))}#work`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: copy.name,
            item: url,
          },
        ],
      },
    ],
  };
}

export function documentHead(pathname: string): string {
  const route = parseRoute(pathname);
  const t = messagesFor(route.lang);
  const title = pageTitle(pathname);
  const description = pageDescription(pathname);
  const canonical = route.kind === "notFound" ? absoluteUrl(homePath(route.lang)) : absoluteUrl(route.path);
  const robots = route.kind === "notFound" ? "noindex, follow" : "index, follow";
  const ogType = route.kind === "case" ? "article" : "website";
  const json =
    route.kind === "home"
      ? homeJsonLd(route.lang)
      : route.kind === "case"
        ? caseJsonLd(pathname)
        : null;

  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    `<meta name="robots" content="${robots}" />`,
    route.kind === "notFound"
      ? ""
      : `<link rel="canonical" href="${escapeHtml(absoluteUrl(route.path))}" />`,
    route.kind === "notFound" ? "" : hreflangTags(pathname),
    `<meta name="theme-color" content="#0b0c0a" />`,
    `<meta name="author" content="Tekmil" />`,
    `<meta property="og:type" content="${ogType}" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta property="og:site_name" content="Tekmil" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:locale" content="${localeFor(route.lang)}" />`,
    localeAlternates(route.lang),
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(t.meta.ogImageAlt)}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(t.meta.ogImageAlt)}" />`,
    json ? `<script type="application/ld+json">${jsonLd(json)}</script>` : "",
  ];

  return tags.filter(Boolean).join("\n    ");
}

export function htmlAttrs(pathname: string): { lang: Lang; dir: "ltr" | "rtl" } {
  const route = parseRoute(pathname);
  return { lang: route.lang, dir: dirFor(route.lang) };
}

export function buildSitemap(): string {
  const urls = allIndexablePaths()
    .map((path) => {
      const alts = alternatePaths(path);
      const links = (["en", "ar", "fa", "x-default"] as const)
        .map(
          (lang) =>
            `    <xhtml:link rel="alternate" hreflang="${lang}" href="${absoluteUrl(alts[lang])}" />`,
        )
        .join("\n");
      return `  <url>\n    <loc>${absoluteUrl(path)}</loc>\n${links}\n  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}
