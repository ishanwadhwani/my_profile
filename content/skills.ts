import type { SkillGroup } from "./types";

export const skills: SkillGroup[] = [
  {
    id: "data",
    label: "Data",
    items: [
      "Snowflake",
      "SQL",
      "Dynamic Tables",
      "Airflow (Astronomer)",
      "dbt",
      "Terraform",
      "Python",
      "AWS S3 and DMS",
      "SQL Server",
      "Power BI",
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: ["Node.js", "Express", "Prisma", "PostgreSQL", "Neon", "Redis", "REST APIs", "Gemini API"],
  },
  {
    id: "frontend",
    label: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Framer Motion", "Sanity"],
  },
  {
    id: "mobile",
    label: "Mobile",
    items: ["React Native", "Expo", "Google Maps APIs"],
  },
  {
    id: "delivery",
    label: "Delivery",
    items: ["Git", "GitLab CI/CD", "Docker", "Vercel", "Railway", "Postman"],
  },
];
