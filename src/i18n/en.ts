import type { Messages } from "./types";

export const en: Messages = {
  meta: {
    title: "Tekmil | Laravel, Filament & Next.js Studio for RTL Sites",
    description:
      "Laravel, Filament and Next.js studio for agencies and startups. Filament admin panels, Arabic and Persian RTL sites, and MVP development.",
    ogImageAlt: "Tekmil: Laravel, Filament and Next.js studio for Arabic and Persian RTL products",
  },
  a11y: {
    skip: "Skip to content",
    primaryNav: "Primary",
    mobileNav: "Mobile",
    footerNav: "Footer",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    filterWork: "Filter work",
    closeProject: "Close project details",
  },
  nav: {
    services: "Services",
    work: "Work",
    stack: "Stack",
    process: "Process",
    contact: "Contact",
  },
  cta: {
    startProject: "Start a Project",
    selectedWork: "Selected work",
    viewArchitecture: "View architecture",
    liveSite: "Live site",
    openLive: "Open live project",
    close: "Close",
  },
  hero: {
    kicker: "Full-stack engineering studio · tekmil.dev",
    title: "Custom Laravel, Filament & Next.js systems, built for production.",
    body: "Tekmil designs and ships Laravel, Filament, Next.js and SvelteKit products for agencies and startups, including Arabic and Persian RTL websites. Founded by Milad Sarli, with 10+ years of full-stack engineering.",
    directLine: "Direct line",
    stackKicker: "Delivery stack",
    production: "PRODUCTION",
    stackNote:
      "Architecture first. Then the storefront, the admin, the API, and the deployment path that keeps them running.",
    layers: [
      { label: "Storefront", value: "Next.js · SvelteKit" },
      { label: "Admin", value: "Filament" },
      { label: "Core", value: "Laravel · TypeScript" },
      { label: "Services", value: "Rust · Axum" },
      { label: "Ops", value: "Docker · n8n" },
    ],
  },
  services: {
    kicker: "Services",
    title: "Four practices. One delivery standard.",
    body: "We take products from architecture through launch: internal systems, commerce, SaaS, and the services that connect them.",
    items: {
      crm: {
        index: "01",
        title: "Enterprise CRM & Internal Systems",
        summary:
          "Multi-tenant CRMs, BPMN/BPMS workflow and form builders, billing and invoicing, client portals, and Filament admin panels.",
        points: [
          "Tenant isolation, roles, and operational dashboards",
          "Workflow and form builders for real business processes",
          "Invoicing, tax handling, tickets, and client portals",
        ],
      },
      commerce: {
        index: "02",
        title: "Headless E-Commerce & Storefronts",
        summary:
          "Fast Next.js and SvelteKit storefronts backed by scalable Laravel + Filament commerce engines.",
        points: [
          "Catalog, inventory, and order operations in one admin",
          "Storefronts built for speed, SEO, and conversion",
          "Payments, fulfillment, and merchandising workflows",
        ],
      },
      saas: {
        index: "03",
        title: "Custom Web Apps & SaaS MVPs",
        summary:
          "End-to-end architecture, API design, database modeling, and rapid milestone-based delivery.",
        points: [
          "Product architecture before the first sprint starts",
          "Clear data models, APIs, and admin surfaces",
          "Milestone delivery you can review in production-like environments",
        ],
      },
      apis: {
        index: "04",
        title: "High-Performance APIs, Rust Services & Automation",
        summary:
          "Rust (Axum) microservices, Dockerized deployments, n8n workflows, and Telegram/webhook bots.",
        points: [
          "APIs designed for load, latency, and clear contracts",
          "Containerized services with repeatable deploys",
          "Automation across n8n, webhooks, and messaging bots",
        ],
      },
    },
  },
  work: {
    kicker: "Selected work",
    title: "Systems already in use.",
    body: "Live products and private client platforms. Open a case study to inspect the architecture and stack.",
    filters: {
      all: "All",
      crm: "Enterprise & CRM",
      commerce: "E-Commerce",
      platforms: "Platforms & LMS",
      websites: "Websites / Local Business",
    },
    categories: {
      crm: "Enterprise & CRM",
      commerce: "E-Commerce",
      platforms: "Platforms & LMS",
      websites: "Websites / Local Business",
    },
    privateClient: "Private Client",
    livePrefix: "Live",
    architecture: "Architecture",
    stack: "Stack",
    previewAlt: "Preview of",
    caseStudy: "Case study",
    projects: {
      roham: {
        name: "Roham CRM",
        summary:
          "Multi-tenant enterprise CRM with a visual BPMN/BPMS workflow builder, invoicing and Moadian tax compliance, client portal, ticketing, inventory, campaigns, and Telegram bot integration.",
        architecture: [
          "Laravel API with Sanctum authentication and the Moadian tax SDK for invoicing compliance.",
          "SvelteKit operator surface, including a visual BPMN/workflow builder built with @xyflow/svelte.",
          "Sales, projects, invoices, contracts, tickets, attendance, inventory, and campaigns sit in one tenant-isolated system.",
          "Chart.js dashboards, Excel export, a client portal, and a Telegram bot extend the CRM beyond day-to-day admin work.",
        ],
        stack: ["Laravel", "Sanctum", "SvelteKit", "@xyflow/svelte", "Moadian tax SDK", "Chart.js", "Tailwind CSS v4"],
      },
      "kral-mode": {
        name: "Kral Mode",
        summary:
          "Fashion e-commerce platform with a Laravel and Filament admin, a Next.js storefront, AI background removal, and payment-gateway checkout.",
        architecture: [
          "Laravel holds catalog, inventory, and order operations.",
          "Filament gives the merchandising team a structured admin for products and fulfillment.",
          "A Next.js storefront with Radix UI and Tailwind CSS presents collections, product detail, and checkout.",
          "AI background removal and a payment gateway support merchandising and purchase.",
        ],
        stack: ["Laravel", "Filament", "Next.js", "Radix UI", "Tailwind CSS", "AI background removal", "Payment gateway"],
      },
      "donyaye-bazr": {
        name: "Donyaye Bazr",
        summary:
          "Decoupled agriculture and seed e-commerce rebuild: Laravel 11 API with Filament admin, and a Next.js 16 App Router storefront.",
        architecture: [
          "Laravel 11 API with Sanctum, Laravel Scout search, Filament Shield permissions, and SEO tooling.",
          "Filament admin covers catalog, inventory, and orders for seeds, fertilizers, growing media, and garden equipment.",
          "Next.js 16 App Router storefront in TypeScript, Tailwind CSS v4, and shadcn/ui.",
          "Product records keep seasonal and hybrid attributes that a generic shop theme would flatten.",
        ],
        stack: ["Laravel 11", "Filament", "Sanctum", "Laravel Scout", "Filament Shield", "Next.js 16", "shadcn/ui"],
      },
      "arezou-home": {
        name: "Arezou Home",
        summary:
          "Home-appliances e-commerce store and custom storefront with interactive 3D product previews, live at arezouhome.ir.",
        architecture: [
          "Laravel REST API on PHP 8.4 with Sanctum authentication.",
          "SvelteKit storefront in TypeScript, Tailwind CSS v4, and bits-ui.",
          "Interactive 3D product previews use @google/model-viewer on the public shop.",
          "The live storefront is https://arezouhome.ir/.",
        ],
        stack: ["Laravel", "PHP 8.4", "Sanctum", "SvelteKit", "Tailwind CSS v4", "bits-ui", "@google/model-viewer"],
      },
      goglanco: {
        name: "Goglanco",
        summary:
          "Tekmil's first US client: a public Next.js website for a US-based oriental and Persian rug and carpet workshop specializing in repair, cleaning, and restoration.",
        architecture: [
          "Public website for a US-based oriental and Persian rug and carpet workshop focused on repair, cleaning, and restoration.",
          "Built with Next.js as Tekmil's first engagement for a client in the United States.",
          "Contact and quote request form for inbound inquiries.",
          "Weekend consultation booking for Saturday rug inspection and price quotes. The live site is https://goglanco.com.",
        ],
        stack: ["Next.js"],
      },
      mehmankhane: {
        name: "Mehmankhane",
        summary:
          "Official guesthouse and hotel room reservation system for Khorasan province, covering three guesthouses, exclusive full-house booking, and manager approval.",
        architecture: [
          "Laravel 13 JSON API with Sanctum and spatie/laravel-permission, with super-admin, manager, and requester roles.",
          "Booking rules cover overlap prevention, a 48-hour stay cap, and 10-day open booking windows.",
          "Reservations include meal selection, Jalali calendar scheduling, and manager approval up to 24 hours before check-in, with automated hourly expiration.",
          "SvelteKit 5 operator UI in TypeScript, Tailwind CSS v4, RTL shadcn-style components, and a Jalali calendar.",
        ],
        stack: ["Laravel 13", "Sanctum", "spatie/laravel-permission", "SvelteKit 5", "Jalali calendar", "RBAC"],
      },
      maktabler: {
        name: "Maktabler & Tekmil Academy",
        summary:
          "Tekmil Academy LMS plus Maktabler student attendance and continuous grading, built as two Laravel education systems.",
        architecture: [
          "Tekmil Academy LMS: Laravel 12, Filament v4, Inertia.js v2 with SSR, and Svelte 5 with shadcn-svelte and Tailwind CSS v4.",
          "Maktabler: Laravel and Filament for student attendance and continuous grading.",
          "Maktabler admin uses filament-shield, filament-excel, and filament-activity-log.",
          "The public academy surface is tekmil.ir; the broader engagement remains a private client case.",
        ],
        stack: ["Laravel 12", "Filament v4", "Inertia.js v2", "Svelte 5", "shadcn-svelte", "filament-shield"],
      },
      "shams-motahar": {
        name: "Shams Motahar Academy",
        summary:
          "Virtual seminary (hawza) school and Dar al-Ifta platform: class enrollment, tuition receipts, classrooms, timed online exams, report cards, and fatwa questions, with a Persian RTL interface.",
        architecture: [
          "Laravel 13 REST API with Sanctum token authentication, and roles for students, teachers, admins, Q&A moderators, and Dar al-Ifta staff.",
          "SvelteKit frontend with Svelte 5 runes and Tailwind CSS 4. The same codebase ships as a website, a PWA, and a Capacitor mobile app.",
          "Persian RTL interface with Jalali dates. Students request classes, upload tuition receipts for admin review, and join classrooms with session links, materials, homework, and chat.",
          "Timed online exams with autosave, auto-submit, and anti-cheat signals, plus a grading workflow; report cards with term coefficients; Dar al-Ifta fatwa questions with tracking codes and a staff queue; a religious Q&A archive; announcements; and teacher salaries.",
        ],
        stack: ["Laravel 13", "Sanctum", "SvelteKit", "Svelte 5", "Tailwind CSS 4", "PWA", "Capacitor", "Jalali calendar"],
      },
    },
  },
  stack: {
    kicker: "Tech stack",
    title: "Tools chosen for the job, not the trend.",
    body: "Laravel and Filament for operational systems. Next.js and SvelteKit for public surfaces. Rust when the service has to stay fast under load.",
    items: {
      laravel: { name: "Laravel", note: "Application core, commerce engines, admin systems" },
      filament: { name: "Filament", note: "Operator panels, CRMs, and internal tools" },
      next: { name: "Next.js", note: "Storefronts and product frontends" },
      svelte: { name: "SvelteKit", note: "Fast, focused web surfaces" },
      rust: { name: "Rust", note: "Axum services where latency and throughput matter" },
      typescript: { name: "TypeScript", note: "Typed clients, APIs, and shared contracts" },
      sql: { name: "MySQL / PostgreSQL", note: "Relational models for operational systems" },
      docker: { name: "Docker", note: "Repeatable builds and deployments" },
      n8n: { name: "n8n & Automation", note: "Workflows, webhooks, and bot integrations" },
    },
  },
  process: {
    kicker: "How we work",
    title: "A short path from brief to production.",
    steps: {
      "01": {
        title: "Discovery & Architecture",
        body: "We map the product, constraints, and data model first. Scope, stack, and milestones are written down before implementation starts.",
      },
      "02": {
        title: "Rapid Milestone Sprints",
        body: "Work ships in reviewable increments. Each milestone has a visible outcome: an admin flow, a storefront path, an API contract, or a deployed service.",
      },
      "03": {
        title: "QA & Production Launch",
        body: "We test the paths that matter, harden the release, and put the system into production with a clear cutover.",
      },
      "04": {
        title: "Ongoing Support",
        body: "After launch we stay available for fixes, operational changes, and the next set of product work.",
      },
    },
  },
  contact: {
    kicker: "Contact",
    title: "Tell us what needs to ship.",
    body: "Write directly, or assemble a brief and open it as an email draft. The form stays on this page — no backend, no lost submissions.",
    studioEmail: "STUDIO EMAIL",
    copyEmail: "Copy email",
    copied: "Copied",
    emailCopied: "Email copied to clipboard.",
    name: "Name",
    email: "Email",
    projectType: "Project type",
    budget: "Budget range",
    summary: "Project summary",
    selectType: "Select a type",
    selectRange: "Select a range",
    openDraft: "Open email draft",
    copyBrief: "Copy brief",
    briefCopied: "Brief copied",
    briefCopiedLive: "Brief copied to clipboard.",
    submitHint: "Submitting opens a pre-filled draft to hello@tekmil.dev.",
    submittedHint:
      "Your email client should open with the brief filled in. If it does not, copy the brief and send it to hello@tekmil.dev.",
    types: {
      crm: "Enterprise CRM / internal system",
      commerce: "E-commerce platform",
      saas: "Custom web app / SaaS MVP",
      apis: "API, Rust service, or automation",
      other: "Other",
    },
    budgets: {
      under5: "Under $5,000",
      "5to15": "$5,000 – $15,000",
      "15to40": "$15,000 – $40,000",
      over40: "$40,000+",
      unsure: "Not sure yet",
    },
    errors: {
      name: "Enter your name.",
      email: "Enter a valid email address.",
      projectType: "Choose a project type.",
      budget: "Choose a budget range.",
      summary: "Add a short summary of at least 20 characters.",
    },
    brief: {
      name: "Name",
      email: "Email",
      projectType: "Project type",
      budget: "Budget range",
      summary: "Project summary",
      subject: "Project inquiry from",
    },
  },
  agencies: {
    kicker: "For agencies",
    title: "White-label delivery for agency teams.",
    body: "Agencies bring Tekmil in for white-label Laravel and Next.js development, Filament admin panels, and Arabic and Persian RTL implementation. Startups use the same path for MVP development.",
    points: [
      "White-label Laravel and Next.js development for agencies",
      "Arabic and Persian RTL web development",
      "Filament admin panels for operational teams",
      "MVP development for startups",
    ],
  },
  caseStudy: {
    titleSuffix: "Case Study",
    related: "Related work",
    backToWork: "Back to work",
    breadcrumbHome: "Home",
    breadcrumbWork: "Work",
    overview: "Overview",
  },
  notFound: {
    kicker: "404",
    title: "This page is not on tekmil.dev.",
    body: "The URL does not match a published page. Continue from the English, Arabic, or Persian home page, or open the selected work.",
    home: "Home",
    work: "Selected work",
    arabic: "العربية",
    persian: "فارسی",
  },
  footer: {
    blurb: "Full-stack engineering studio. Laravel, Filament, Next.js, and Arabic and Persian RTL products.",
    copyright: "© 2026 Tekmil · tekmil.dev",
    github: "GitHub",
    x: "X",
  },
};
