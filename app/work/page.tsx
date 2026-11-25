import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { WorkBrowser } from "@/components/work/work-browser";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Products, client work, mobile apps and concept builds by Ishan Wadhwani. Case studies for CashFlow Command and the CredBrick lending platform.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <Container className="py-14 sm:py-20">
      <p className="font-mono text-xs text-subtle">
        <span className="text-data">SELECT</span> * <span className="text-data">FROM</span> work
        <span className="text-data"> ORDER BY</span> impact <span className="text-data">DESC</span>;
      </p>
      <h1 className="mt-4 text-4xl font-semibold leading-tight text-fg sm:text-5xl">Everything I have built.</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
        My own products, freelance work for clients, a couple of mobile apps, and a concept studio of
        sites built to try new industries. Projects with a case study open into a full write-up.
      </p>
      <div className="mt-10">
        <Suspense fallback={<p className="font-mono text-xs text-subtle">Loading rows...</p>}>
          <WorkBrowser />
        </Suspense>
      </div>
    </Container>
  );
}
