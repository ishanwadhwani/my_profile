import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <Container size="sm" className="py-24 sm:py-32">
      <div className="overflow-hidden rounded-lg border border-line bg-surface font-mono text-sm">
        <div className="border-b border-line px-5 py-3 text-[11px] text-subtle">query.sql</div>
        <div className="space-y-2 px-5 py-6">
          <p>
            <span className="text-data">SELECT</span> page <span className="text-data">FROM</span> site{" "}
            <span className="text-data">WHERE</span> url = <span className="text-accent">&apos;this one&apos;</span>;
          </p>
          <p className="text-subtle">0 rows returned in 0.01s</p>
        </div>
      </div>
      <h1 className="mt-10 text-4xl font-semibold text-fg">This page does not exist.</h1>
      <p className="mt-3 text-lg text-muted">It may have moved in the redesign. These still work:</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/">Home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/work">Work</Link>
        </Button>
        <Button asChild variant="ghost">
          <Link href="/resume">Resume</Link>
        </Button>
      </div>
    </Container>
  );
}
