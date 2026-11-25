import type { FreelanceGig } from "./types";

export const freelance: FreelanceGig[] = [
  {
    id: "credbrick",
    client: "CredBrick",
    what: "Lending CRM and 10+ client sites",
    start: "Jul 2024",
    end: "Jun 2026",
    summary:
      "Freelance full-stack engineer for a fintech company that runs a loan management CRM and a group of lending brands.",
    points: [
      "Built a lead assignment pause for sales agents using Redis TTL keys, with pause and resume API routes and an inline editor in the CRM.",
      "Built a multi-step KYC onboarding flow with e-sign gating, tooltips and GTM tracking.",
      "Kept 10+ client-facing lending sites healthy, including DigiIndia Loans with perfect Lighthouse SEO and performance scores.",
      "Rebuilt a three-level grievance escalation page and a public states and cities API.",
    ],
    stack: ["Next.js", "TypeScript", "Express", "Redis", "Tailwind CSS", "shadcn/ui"],
    caseStudy: "credbrick",
  },
  {
    id: "mansys",
    client: "Mansys Mantra",
    what: "Recruitment and migration site",
    start: "Jan 2025",
    end: "Apr 2025",
    summary:
      "Built the website for an agency that places skilled trade workers in jobs in Australia and helps them migrate.",
    points: [
      "Built the site in Next.js with Sanity, so the team can update roles and pages without a developer.",
      "Built the candidate application form and the flow around it.",
    ],
    stack: ["Next.js", "TypeScript", "Sanity"],
    links: [
      { label: "mansysmantra.com", href: "https://www.mansysmantra.com/" },
      { label: "Code", href: "https://github.com/ishanwadhwani/mansys" },
    ],
  },
  {
    id: "orbit",
    client: "Orbit Global",
    what: "Shatam Jeeva and other client sites",
    start: "Apr 2024",
    end: "Sep 2024",
    summary:
      "Rebuilt and maintained websites for Orbit Global's clients, led by the Shatam Jeeva wellness site.",
    points: [
      "Rebuilt Shatam Jeeva as a Next.js single page app with Tailwind and smooth, light animations.",
      "Maintained and updated several other client sites with regular content and feature changes.",
    ],
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    links: [{ label: "shatamjeeva.life", href: "https://www.shatamjeeva.life" }],
  },
  {
    id: "coneio",
    client: "Coneio Exim",
    what: "First frontend role",
    start: "Dec 2022",
    end: "Feb 2023",
    summary:
      "My first paid work, in my second year of college. Built and fixed frontend pages for an export company.",
    points: ["Built responsive pages in HTML, CSS and JavaScript."],
    stack: ["HTML", "CSS", "JavaScript"],
  },
];
