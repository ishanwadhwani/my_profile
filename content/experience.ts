import type { Job } from "./types";

export const experience: Job[] = [
  {
    id: "accenture",
    company: "Accenture",
    context: "Client: global mining company",
    location: "Gurugram, India",
    mode: "Hybrid",
    roles: [
      {
        title: "Data Engineer, Snowflake",
        officialTitle: "Data Eng, Mgmt & Governance Analyst",
        start: "Jun 2026",
        end: "Present",
        points: [
          "Build and update Snowflake pipelines across 25+ tables using Terraform templates: Dynamic Tables built from stage tables, new columns, and QA views defined in YAML.",
          "Ship every change through GitLab CI/CD, from RAW to QA, so no table is changed by hand.",
        ],
      },
      {
        title: "Data Engineer, Snowflake",
        officialTitle: "Data Eng, Mgmt & Governance Associate",
        start: "Jul 2024",
        end: "Jun 2026",
        points: [
          "Cut pipeline build time by 40% with 15 reusable Astronomer (Airflow) DAG templates for ETL.",
          "Modelled terabytes of operations data in Snowflake and improved query throughput by 50% with clustering and micro-partition tuning.",
          "Built a Python tool that removes duplicate records inside pipelines, cutting errors by 90% and saving 70% of development time.",
          "Set up DAGs that run multi-stage jobs across Snowflake and AWS, and resolved production incidents across SQL Server, Airflow, S3, Snowflake and Power BI.",
        ],
      },
    ],
    stack: ["Snowflake", "Terraform", "GitLab CI/CD", "Airflow", "Python", "AWS S3", "SQL Server", "Power BI"],
  },
  {
    id: "nyx",
    company: "NYX",
    location: "Bengaluru, India",
    mode: "Remote",
    roles: [
      {
        title: "Software Engineer Intern",
        start: "Feb 2024",
        end: "Jul 2024",
        points: [
          "Rebuilt the homepage and product pages in Next.js, reaching 95+ Lighthouse scores and cutting bounce rate by 25%.",
          "Ran A/B tests and UI rollouts with the product and analytics teams that lifted conversion by 20%.",
          "Delivered 8+ features end to end and helped other interns with GitHub workflows.",
        ],
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
];
