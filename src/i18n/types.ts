import type {
  BudgetId,
  NavKey,
  ProcessIndex,
  ProjectId,
  ProjectTypeId,
  ServiceId,
  StackId,
  WorkCategory,
  WorkFilter,
} from "../data";

export const LANGS = ["en", "ar", "fa"] as const;
export type Lang = (typeof LANGS)[number];

export type Messages = {
  meta: {
    title: string;
    description: string;
    ogImageAlt: string;
  };
  a11y: {
    skip: string;
    primaryNav: string;
    mobileNav: string;
    footerNav: string;
    openMenu: string;
    closeMenu: string;
    language: string;
    filterWork: string;
    closeProject: string;
  };
  nav: Record<NavKey, string>;
  cta: {
    startProject: string;
    selectedWork: string;
    viewArchitecture: string;
    liveSite: string;
    openLive: string;
    close: string;
  };
  hero: {
    kicker: string;
    title: string;
    body: string;
    directLine: string;
    stackKicker: string;
    production: string;
    stackNote: string;
    layers: { label: string; value: string }[];
  };
  services: {
    kicker: string;
    title: string;
    body: string;
    items: Record<
      ServiceId,
      { index: string; title: string; summary: string; points: string[] }
    >;
  };
  work: {
    kicker: string;
    title: string;
    body: string;
    filters: Record<WorkFilter, string>;
    categories: Record<WorkCategory, string>;
    privateClient: string;
    livePrefix: string;
    architecture: string;
    stack: string;
    previewAlt: string;
    caseStudy: string;
    projects: Record<
      ProjectId,
      {
        name: string;
        summary: string;
        architecture: string[];
        stack: string[];
      }
    >;
  };
  stack: {
    kicker: string;
    title: string;
    body: string;
    items: Record<StackId, { name: string; note: string }>;
  };
  process: {
    kicker: string;
    title: string;
    steps: Record<ProcessIndex, { title: string; body: string }>;
  };
  contact: {
    kicker: string;
    title: string;
    body: string;
    studioEmail: string;
    copyEmail: string;
    copied: string;
    emailCopied: string;
    name: string;
    email: string;
    projectType: string;
    budget: string;
    summary: string;
    selectType: string;
    selectRange: string;
    openDraft: string;
    copyBrief: string;
    briefCopied: string;
    briefCopiedLive: string;
    submitHint: string;
    submittedHint: string;
    types: Record<ProjectTypeId, string>;
    budgets: Record<BudgetId, string>;
    errors: {
      name: string;
      email: string;
      projectType: string;
      budget: string;
      summary: string;
    };
    brief: {
      name: string;
      email: string;
      projectType: string;
      budget: string;
      summary: string;
      subject: string;
    };
  };
  agencies: {
    kicker: string;
    title: string;
    body: string;
    points: string[];
  };
  caseStudy: {
    titleSuffix: string;
    related: string;
    backToWork: string;
    breadcrumbHome: string;
    breadcrumbWork: string;
    overview: string;
  };
  notFound: {
    kicker: string;
    title: string;
    body: string;
    home: string;
    work: string;
    arabic: string;
    persian: string;
  };
  footer: {
    blurb: string;
    copyright: string;
    github: string;
    x: string;
  };
};
