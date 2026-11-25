export type Audience = "hiring" | "building";

export type Social = {
  id: "github" | "linkedin" | "dribbble" | "medium" | "email";
  label: string;
  href: string;
  handle: string;
};

export type Role = {
  title: string;
  /** Official title, when the display title is a plain-English version of it. */
  officialTitle?: string;
  start: string;
  end: string;
  points: string[];
};

export type Job = {
  id: string;
  company: string;
  context?: string;
  location: string;
  mode: string;
  roles: Role[];
  stack: string[];
};

export type FreelanceGig = {
  id: string;
  client: string;
  what: string;
  start: string;
  end: string;
  summary: string;
  points: string[];
  stack: string[];
  /** Slug of a case study in projects.ts, if there is one. */
  caseStudy?: string;
  links?: { label: string; href: string }[];
};

export type ProjectKind = "product" | "client" | "concept" | "mobile";

export type Screenshot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type CaseStudyBlock =
  | { type: "text"; heading: string; body: string[] }
  | { type: "list"; heading: string; items: string[] }
  | { type: "facts"; heading: string; items: { label: string; value: string }[] }
  | { type: "gallery"; heading: string; shots: Screenshot[] };

export type Project = {
  slug: string;
  title: string;
  kind: ProjectKind;
  /** One line: what it is and who it is for. */
  tagline: string;
  /** Two or three sentences: what it does, who uses it, what is technically interesting. */
  summary: string;
  role: string;
  year: string;
  status?: "Live" | "Early access" | "In progress" | "Archived";
  stack: string[];
  /** Leave empty until the site is live. The UI shows a placeholder. */
  live?: string;
  repo?: string;
  cover?: Screenshot;
  featured?: Partial<Record<Audience, number>>;
  /** Present only for projects with a full case study page. */
  caseStudy?: {
    intro: string;
    outcome: { label: string; value: string }[];
    blocks: CaseStudyBlock[];
  };
};

export type SkillGroup = {
  id: string;
  label: string;
  items: string[];
};

export type Cert = {
  name: string;
  issuer: string;
  issued: string;
  expires?: string;
  /** Verify link (Credly or issuer page). Leave empty until added. */
  verifyUrl?: string;
};
