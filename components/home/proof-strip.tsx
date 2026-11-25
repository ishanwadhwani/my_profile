import { Container } from "@/components/ui/container";
import { proofPoints } from "@/content/profile";

export function ProofStrip() {
  return (
    <section aria-label="Results at a glance" className="border-y border-line bg-surface">
      <Container className="px-0 sm:px-0 lg:px-8">
        <dl className="grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
          {proofPoints.map((point) => (
            <div key={point.label} className="flex flex-col gap-2 bg-surface px-5 py-7 sm:px-8 sm:py-9">
              <dt className="order-2 text-[13px] leading-snug text-muted sm:text-sm">{point.label}</dt>
              <dd className="order-1 font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                {point.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
