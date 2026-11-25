import type { Audience, Social } from "./types";

export const profile = {
  name: "Ishan Wadhwani",
  shortName: "Ishan",
  location: "Lucknow, India",
  email: "iwadhwani029@gmail.com",
  site: "https://ishanwadhwani.vercel.app",
  resumePdf: "/IshanWadhwani_Resume.pdf",
  /** Shown in the header pill and the hero. */
  status: "Open to data engineering roles",
  roleLine: "Data engineer at Accenture. Product builder after hours.",
  seoDescription:
    "Ishan Wadhwani is a Snowflake data engineer at Accenture who also builds full-stack products with Next.js, TypeScript and Postgres. Based in Lucknow, India.",
  about: [
    "By day I build and run Snowflake pipelines for a global mining company at Accenture. Terraform templates, Dynamic Tables, Airflow DAGs and the CI/CD that ships them.",
    "After hours I build products end to end. My current one is CashFlow Command, a GST-ready cashflow tool for Indian small businesses. Before that I spent two years as a freelance engineer for a lending company, a migration agency and a wellness brand.",
    "Working on both sides helps. I know what clean data looks like, and I know what the person at the end of the dashboard actually needs from it.",
  ],
  facts: [
    { label: "Based in", value: "Lucknow, India" },
    { label: "Now", value: "Accenture, Snowflake data engineering" },
    { label: "Building", value: "CashFlow Command" },
    { label: "Studied", value: "B.Tech, Manipal University Jaipur" },
  ],
} as const;

/** Hero copy for each audience. The hero switch flips between these. */
export const heroCopy: Record<
  Audience,
  {
    headline: string;
    accentWord: string;
    lead: string;
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
  }
> = {
  hiring: {
    headline: "Data engineer who also ships the whole",
    accentWord: "product.",
    lead: "I build Snowflake pipelines at Accenture for a global mining company, and I build full-stack products in my own time. SnowPro Core certified. Two years in production data engineering, and shipping web products since 2022.",
    primary: { label: "Download resume", href: "/IshanWadhwani_Resume.pdf" },
    secondary: { label: "See selected work", href: "#work" },
  },
  building: {
    headline: "I design and build web products, from the database to the",
    accentWord: "launch.",
    lead: "Lending CRMs, marketing sites, SaaS dashboards and mobile apps. I have shipped them for clients in India and Australia, and I run my own SaaS. Next.js, TypeScript, Postgres, and data that holds up.",
    primary: { label: "Start a project", href: "#contact" },
    secondary: { label: "See client work", href: "/work?type=client" },
  },
};

export const proofPoints = [
  { value: "40%", label: "faster pipeline builds with reusable Airflow DAG templates" },
  { value: "50%", label: "better Snowflake query throughput after clustering work" },
  { value: "25+", label: "Snowflake tables shipped through Terraform and GitLab CI/CD" },
  { value: "10+", label: "client sites built and maintained as a freelancer" },
] as const;

export const socials: Social[] = [
  {
    id: "email",
    label: "Email",
    href: "mailto:iwadhwani029@gmail.com",
    handle: "iwadhwani029@gmail.com",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ishan-wadhwani",
    handle: "in/ishan-wadhwani",
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/ishanwadhwani",
    handle: "ishanwadhwani",
  },
  {
    id: "dribbble",
    label: "Dribbble",
    href: "https://dribbble.com/ishan-wadhwani",
    handle: "ishan-wadhwani",
  },
  {
    id: "medium",
    label: "Medium",
    href: "https://medium.com/@ishanwadhwani",
    handle: "@ishanwadhwani",
  },
];

export const education = {
  degree: "B.Tech, Computer and Communication Engineering",
  school: "Manipal University Jaipur",
  period: "2020 to 2024",
  note: "CGPA 8.78 / 10. Secretary General of Randomize MUJ, ran 5+ technical workshops for 120+ students.",
} as const;
