import Link from "next/link";
import type { Department } from "@/lib/types";
import { MainNav } from "./MainNav";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand font-display text-base font-bold text-white">
        SI
      </span>
      <span className={`font-display text-xl font-bold tracking-tight ${light ? "text-white" : "text-ink"}`}>
        Supreme<span className={light ? "text-white/60" : "text-brand"}>Insight</span>
      </span>
    </span>
  );
}

export function Header({ departments = [] }: { departments?: Department[] }) {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/[0.06] bg-white/90 backdrop-blur-xl">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="SupremeInsight home" className="shrink-0">
          <Logo />
        </Link>
        <MainNav topics={departments.map((d) => ({ slug: d.slug, name: d.name, description: d.description }))} />
      </div>
    </header>
  );
}
