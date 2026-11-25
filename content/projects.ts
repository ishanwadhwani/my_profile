import type { Project, ProjectKind } from "./types";

const cf = (file: string, alt: string, width: number, height: number, caption?: string) => ({
  src: `/work/cashflow/${file}`,
  alt,
  width,
  height,
  caption,
});

export const projects: Project[] = [
  {
    slug: "cashflow-command",
    title: "CashFlow Command",
    kind: "product",
    tagline: "Cashflow forecasting and GST invoicing for Indian small businesses.",
    summary:
      "A multi-tenant SaaS that tells a small business who will pay late before it happens. It handles GST-correct invoices, receivables, payroll and a 90-day cash forecast, and reads vendor bills with Gemini. I designed and built all of it, from the Postgres schema to the landing page.",
    role: "Solo founder and engineer",
    year: "2026",
    status: "Early access",
    stack: ["Next.js", "TypeScript", "Express", "Prisma", "Neon Postgres", "Gemini API", "Vercel", "Railway"],
    live: "https://grace-cashflow.vercel.app",
    cover: cf(
      "forecast.png",
      "CashFlow Command forecast screen with actual and projected cash bars for the next 90 days",
      1607,
      702,
    ),
    featured: { hiring: 1, building: 1 },
    caseStudy: {
      intro:
        "Most small businesses in India are profitable on paper and tight on cash. They find out a client is paying late only when the invoice is already 30 days overdue, and their receivables live in a spreadsheet nobody trusts. CashFlow Command (code name Grace) puts invoicing, GST, receivables, payroll and a forward cash forecast in one place, so the owner sees a cash crunch weeks before it hits.",
      outcome: [
        { label: "Status", value: "Early access, waitlist open" },
        { label: "Tenancy", value: "Many businesses per login" },
        { label: "Forecast", value: "14, 30, 60 and 90 days" },
        { label: "Roles", value: "5, from owner to viewer" },
      ],
      blocks: [
        {
          type: "text",
          heading: "The problem",
          body: [
            "Plenty of owners can tell you last month's revenue but not next month's cash position. GST makes it harder: the tax due on the 20th is real money that is easy to forget when you look at a bank balance.",
            "Existing tools either stop at invoicing or are built for accountants. I wanted something an owner opens on Monday morning and immediately knows who to call first.",
          ],
        },
        {
          type: "gallery",
          heading: "What it does",
          shots: [
            cf("dashboard.png", "Dashboard with outstanding receivables, payables and due dates", 1592, 847, "Receivables and payables at a glance, with overdue items first."),
            cf("client-reliability.png", "Client reliability scores ranking customers by how they pay", 1602, 427, "Each client gets a reliability score based on how they actually pay."),
            cf("gst-report.png", "GST summary report with output and input GST by tax rate", 1622, 676, "GST summary: output minus input, so the owner knows what is due."),
            cf("invoice.png", "GST invoice with HSN codes and a UPI QR code", 1595, 797, "GST invoices with place of supply, HSN codes and a UPI QR."),
            cf("business-health.png", "Business health report with profit and loss on cash and accrual basis", 1596, 802, "Profit and loss on both cash and accrual basis."),
            cf("team.png", "Team list with owner, accountant, editor and viewer roles", 1176, 722, "Role-based access for the owner, their accountant and their team."),
          ],
        },
        {
          type: "list",
          heading: "How it is built",
          items: [
            "Three apps: a Next.js frontend on Vercel, an Express and TypeScript API on Railway, and a separate Next.js landing page with a waitlist.",
            "Prisma on Neon Postgres. Every row is scoped to a business, and every API route checks the user's role for that business on the server, never only in the UI.",
            "GST logic picks IGST or CGST plus SGST from the place of supply, and handles reverse charge for imports and foreign vendors.",
            "Payroll handles people who join or leave mid-month with correct proration, and all of it flows into the cash forecast.",
            "Bill scanning sends a photo to Gemini, fills in the fields, and always asks the user to confirm before saving. No blind automation on money.",
            "Deleted invoices go to a recycle bin with soft delete, because an accountant will always ask for the one you deleted.",
          ],
        },
        {
          type: "text",
          heading: "Decisions I would make again",
          body: [
            "Splitting the API from the frontend early. It made the waitlist site, the app and a future mobile client all talk to one source of truth.",
            "Keeping AI on the input side only. Gemini reads bills, but a person approves every number. For a finance tool, trust matters more than speed.",
          ],
        },
        {
          type: "text",
          heading: "What is next",
          body: [
            "Putting it in front of real owners and CAs is the current focus. Next on the list: logging a bill straight from WhatsApp, invoicing for international clients, and deeper GST filing support.",
          ],
        },
      ],
    },
  },
  {
    slug: "credbrick",
    title: "CredBrick lending platform",
    kind: "client",
    tagline: "Freelance work on a loan management CRM and 10+ lending sites.",
    summary:
      "Two years as the freelance full-stack engineer for a fintech group. I built CRM features for sales agents, a KYC onboarding flow with e-sign gating, and kept more than ten client-facing lending sites fast and healthy.",
    role: "Freelance full-stack engineer",
    year: "2024 to 2026",
    status: "Live",
    stack: ["Next.js", "TypeScript", "Express", "Redis", "Tailwind CSS", "shadcn/ui"],
    live: "", // TODO: add a public link if you want one here
    featured: { hiring: 2, building: 2 },
    caseStudy: {
      intro:
        "CredBrick runs a loan management CRM for sales agents and a group of lending brands such as DigiIndia Loans and WePay Loan. I worked across both: features inside the CRM, and the public sites where borrowers apply.",
      outcome: [
        { label: "Duration", value: "2 years" },
        { label: "Sites looked after", value: "10+" },
        { label: "DigiIndia Loans", value: "Perfect Lighthouse SEO" },
        { label: "Role", value: "Frontend to API" },
      ],
      blocks: [
        {
          type: "text",
          heading: "Lead assignment pause",
          body: [
            "Sales agents needed a way to stop receiving new leads while away, without asking an admin. I added a pause for each agent.",
            "Each pause is a per-user Redis key with a TTL, so a forgotten pause ends on its own. The assignment job skips anyone with a live key. Two small API routes handle pause and resume, and an inline editor in the CRM shows the time left.",
          ],
        },
        {
          type: "text",
          heading: "KYC onboarding",
          body: [
            "I built borrower onboarding as clear steps with tooltips, kept the e-sign step locked until the earlier checks passed, and added GTM and cookie tracking so the team could see where people dropped off.",
          ],
        },
        {
          type: "list",
          heading: "Also shipped",
          items: [
            "A three-level grievance escalation page, with the last level pointing to the RBI as regulation requires.",
            "A public states and cities API used across the lending sites.",
            "Hero and banner redesigns for WePay Loan and other brands.",
            "Ongoing upkeep, fixes and new sections across 10+ client sites.",
          ],
        },
      ],
    },
  },
  {
    slug: "mansys-mantra",
    title: "Mansys Mantra",
    kind: "client",
    tagline: "Website for skilled trade recruitment and migration to Australia.",
    summary:
      "Marketing and application site for an agency that places skilled trade workers in Australian jobs. Built on Next.js with Sanity so the team edits roles and pages themselves.",
    role: "Freelance engineer",
    year: "2025",
    status: "Live",
    stack: ["Next.js", "TypeScript", "Sanity"],
    live: "https://www.mansysmantra.com/",
    repo: "https://github.com/ishanwadhwani/mansys",
    featured: { building: 3 },
  },
  {
    slug: "shatam-jeeva",
    title: "Shatam Jeeva",
    kind: "client",
    tagline: "Wellness brand site, rebuilt for Orbit Global.",
    summary:
      "Rebuilt the Shatam Jeeva site as a Next.js single page app with Tailwind and light motion. Part of a wider set of client sites I maintained for Orbit Global.",
    role: "Freelance engineer",
    year: "2024",
    status: "Live",
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    live: "https://www.shatamjeeva.life",
  },
  {
    slug: "pulsecheck",
    title: "Pulsecheck",
    kind: "product",
    tagline: "Uptime monitoring for websites and APIs.",
    summary:
      "Checks your websites and APIs on a schedule and shows whether each one is up, with a simple dashboard. Built on a Next.js frontend with an Express and Postgres backend.",
    role: "Solo build",
    year: "2025",
    stack: ["Next.js", "Express", "PostgreSQL"],
    live: "",
    repo: "https://github.com/ishanwadhwani/pulsecheck",
    cover: {
      src: "/screens/pulsecheck/pulsechecka.png",
      alt: "Pulsecheck dashboard listing monitored sites and their status",
      width: 1920,
      height: 851,
    },
    featured: { hiring: 3 },
  },
  {
    slug: "invoice-generator",
    title: "Invoice Generator",
    kind: "product",
    tagline: "Invoices with a live preview and PDF export.",
    summary:
      "Type on the left, see the invoice on the right, export a clean PDF. Biller details are saved, which cut form time for repeat users by about 60%.",
    role: "Solo build",
    year: "2025",
    stack: ["Next.js", "TypeScript", "Express", "PostgreSQL"],
    live: "https://invoice-generator-ishanwadhwanis-projects.vercel.app/",
    repo: "https://github.com/ishanwadhwani/invoice-generator",
    cover: {
      src: "/screens/invoicegen/invoice_gena.png",
      alt: "Invoice Generator with the form on the left and live preview on the right",
      width: 1685,
      height: 776,
    },
  },
  {
    slug: "depense",
    title: "Depense",
    kind: "product",
    tagline: "Shared expenses and bill splitting for groups.",
    summary:
      "Track personal spends and split group bills, with a settlements view that shows who owes whom.",
    role: "Solo build",
    year: "2025",
    status: "In progress",
    stack: ["Next.js", "TypeScript", "Express", "Prisma", "PostgreSQL"],
    live: "",
    repo: "https://github.com/ishanwadhwani/depense",
    cover: {
      src: "/screens/depense/depense_group_settlements.png",
      alt: "Depense group settlements screen",
      width: 1896,
      height: 761,
    },
  },
  {
    slug: "voltmaps",
    title: "VoltMaps",
    kind: "mobile",
    tagline: "Find EV charging stations near you.",
    summary:
      "An Android app that shows nearby EV chargers on a map using Google Maps APIs. My first real step into React Native.",
    role: "Solo build",
    year: "2024",
    stack: ["React Native", "Expo", "Google Maps APIs"],
    live: "",
    repo: "",
  },
  {
    slug: "music-in-my-mind",
    title: "Music In My Mind",
    kind: "mobile",
    tagline: "Rent musical instruments from your phone.",
    summary: "A React Native app for renting musical instruments.",
    role: "Solo build",
    year: "2024",
    stack: ["React Native", "Expo"],
    live: "",
    repo: "https://github.com/ishanwadhwani/MusicinMyMind-MMM-",
  },
  // Concept studio: sites designed and built to explore different industries.
  {
    slug: "designage",
    title: "Designage",
    kind: "concept",
    tagline: "Interior design studio. Calm, minimal, scroll-led.",
    summary: "A five-page studio site with smooth scroll and a quiet layout that lets the work breathe.",
    role: "Design and build",
    year: "2026",
    stack: ["React", "GSAP", "Lenis"],
    live: "",
  },
  {
    slug: "hearthlume",
    title: "Hearthlume",
    kind: "concept",
    tagline: "Lighting and furniture brand with animated data sections.",
    summary: "Premium product storytelling, with charts that draw themselves as you scroll.",
    role: "Design and build",
    year: "2026",
    stack: ["React", "Framer Motion"],
    live: "",
  },
  {
    slug: "farhaven",
    title: "Farhaven",
    kind: "concept",
    tagline: "Trip planning and holiday packages.",
    summary: "A travel site for holiday packages, trip planning and transport, with light, quiet motion.",
    role: "Design and build",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "",
  },
  {
    slug: "greenward",
    title: "Greenward",
    kind: "concept",
    tagline: "Online store for plants, pots and care products.",
    summary: "A full storefront: catalogue, filters, product pages and cart.",
    role: "Design and build",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "",
  },
  {
    slug: "farestone",
    title: "Farestone",
    kind: "concept",
    tagline: "Bus ticket booking with seat selection.",
    summary: "City search, date picker, seat map and a full booking flow, with mock sign-in by phone or password.",
    role: "Design and build",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "",
  },
  {
    slug: "transitloop",
    title: "Transitloop",
    kind: "concept",
    tagline: "AI operations software for bus and transit companies.",
    summary: "A dark-first B2B SaaS site with product, solutions, pricing and customer pages.",
    role: "Design and build",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    live: "",
  },
];

export const kindLabels: Record<ProjectKind, string> = {
  product: "Products",
  client: "Client work",
  concept: "Concept studio",
  mobile: "Mobile",
};

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const caseStudies = projects.filter((p) => p.caseStudy);
