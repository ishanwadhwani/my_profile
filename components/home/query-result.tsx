import type { Audience } from "@/content/types";
import { cn } from "@/lib/cn";

type Row = { key: string; value: string; highlight?: boolean };

const rows: Record<Audience, Row[]> = {
  hiring: [
    { key: "name", value: "Ishan Wadhwani" },
    { key: "role", value: "Data Engineer, Snowflake", highlight: true },
    { key: "company", value: "Accenture" },
    { key: "experience", value: "2+ years in data" },
    { key: "certified", value: "SnowPro Core" },
    { key: "stack", value: "Snowflake, Terraform, Airflow, SQL, Python" },
    { key: "also_ships", value: "Next.js, TypeScript, Postgres" },
    { key: "based_in", value: "Lucknow, India" },
    { key: "open_to", value: "Data engineering roles", highlight: true },
  ],
  building: [
    { key: "name", value: "Ishan Wadhwani" },
    { key: "builds", value: "Web apps, SaaS, mobile", highlight: true },
    { key: "clients", value: "India and Australia" },
    { key: "sites_shipped", value: "10+" },
    { key: "stack", value: "Next.js, TypeScript, Express, Postgres" },
    { key: "design", value: "Own designs, no templates" },
    { key: "own_product", value: "CashFlow Command" },
    { key: "based_in", value: "Lucknow, India" },
    { key: "start_with", value: "An email about your idea", highlight: true },
  ],
};

/** The "result" of the hero query. A small, readable record about Ishan. */
export function QueryResult({ audience }: { audience: Audience }) {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-lg border border-line bg-elevated shadow-soft">
        <div className="flex items-center justify-between border-b border-line bg-surface px-4 py-2.5 font-mono text-[11px] text-subtle">
          <span>result.ishan</span>
          <span>1 row</span>
        </div>
        <dl className="divide-y divide-line font-mono text-[12.5px] sm:text-[13px]">
          {rows[audience].map((row) => (
            <div key={row.key} className="grid grid-cols-[8.5rem_1fr] gap-3 px-4 py-2.5 sm:grid-cols-[9.5rem_1fr]">
              <dt className="text-subtle">{row.key}</dt>
              <dd className={cn("text-fg", row.highlight && "text-accent")}>{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div
        aria-hidden
        className="absolute -bottom-3 -right-3 -z-10 hidden h-full w-full rounded-lg border border-line bg-surface sm:block"
      />
    </div>
  );
}
