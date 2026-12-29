export const CONTACT_EMAIL = "hello@tekmil.dev";
export const SITE_URL = "https://tekmil.dev";

export const NAV_HREFS = [
  { href: "#services", key: "services" },
  { href: "#work", key: "work" },
  { href: "#stack", key: "stack" },
  { href: "#process", key: "process" },
  { href: "#contact", key: "contact" },
] as const;

export type NavKey = (typeof NAV_HREFS)[number]["key"];

export const SERVICE_IDS = ["crm", "commerce", "saas", "apis"] as const;
export type ServiceId = (typeof SERVICE_IDS)[number];

export const WORK_FILTER_IDS = ["all", "crm", "commerce", "platforms", "websites"] as const;
export type WorkFilter = (typeof WORK_FILTER_IDS)[number];
export type WorkCategory = Exclude<WorkFilter, "all">;

export const PROJECT_IDS = [
  "roham",
  "kral-mode",
  "donyaye-bazr",
  "arezou-home",
  "goglanco",
  "mehmankhane",
  "maktabler",
  "shams-motahar",
] as const;
export type ProjectId = (typeof PROJECT_IDS)[number];

export type Project = {
  id: ProjectId;
  category: WorkCategory;
  image: string;
  previewHost: string;
  liveUrl?: string;
  privateClient: boolean;
};

export const PROJECTS: Project[] = [
  {
    id: "roham",
    category: "crm",
    image: "/projects/roham.webp",
    previewHost: "roham.site",
    liveUrl: "https://roham.site",
    privateClient: false,
  },
  {
    id: "kral-mode",
    category: "commerce",
    image: "/projects/kral-mode.webp",
    previewHost: "kralmode.com",
    liveUrl: "https://kralmode.com",
    privateClient: false,
  },
  {
    id: "donyaye-bazr",
    category: "commerce",
    image: "/projects/donyaye-bazr.webp",
    previewHost: "donyayebazr.com",
    liveUrl: "https://donyayebazr.com",
    privateClient: false,
  },
  {
    id: "arezou-home",
    category: "commerce",
    image: "/projects/arezou-home.webp",
    previewHost: "arezouhome.ir",
    liveUrl: "https://arezouhome.ir",
    privateClient: false,
  },
  {
    id: "goglanco",
    category: "websites",
    image: "/projects/goglanco.webp",
    previewHost: "goglanco.com",
    liveUrl: "https://goglanco.com",
    privateClient: false,
  },
  {
    id: "mehmankhane",
    category: "platforms",
    image: "/projects/mehmankhane.webp",
    previewHost: "khorasan.stay",
    privateClient: true,
  },
  {
    id: "maktabler",
    category: "platforms",
    image: "/projects/maktabler.webp",
    previewHost: "tekmil.ir",
    privateClient: true,
  },
  {
    id: "shams-motahar",
    category: "platforms",
    image: "/projects/shams-motahar.webp",
    previewHost: "shamsmotahar.ir",
    liveUrl: "https://shamsmotahar.ir",
    privateClient: false,
  },
];

export const STACK_IDS = [
  "laravel",
  "filament",
  "next",
  "svelte",
  "rust",
  "typescript",
  "sql",
  "docker",
  "n8n",
] as const;
export type StackId = (typeof STACK_IDS)[number];

export const PROCESS_INDEXES = ["01", "02", "03", "04"] as const;
export type ProcessIndex = (typeof PROCESS_INDEXES)[number];

export const PROJECT_TYPE_IDS = [
  "crm",
  "commerce",
  "saas",
  "apis",
  "other",
] as const;
export type ProjectTypeId = (typeof PROJECT_TYPE_IDS)[number];

export const BUDGET_IDS = ["under5", "5to15", "15to40", "over40", "unsure"] as const;
export type BudgetId = (typeof BUDGET_IDS)[number];
