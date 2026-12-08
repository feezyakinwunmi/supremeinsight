import Link from "next/link";
import { LEGAL_UPDATED } from "@/lib/site";

export type LegalSection = { id: string; title: string; body: React.ReactNode };

export function LegalPage({ title, intro, sections }: { title: string; intro: React.ReactNode; sections: LegalSection[] }) {
  return (
    <div className="container-x py-10 md:py-14">
      <header className="border-b border-ink/10 pb-10">
        <p className="text-sm font-medium text-ink/50">Legal</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
        <p className="mt-3 text-sm tabular-nums text-ink/50">Last updated {LEGAL_UPDATED}</p>
      </header>

      <div className="grid gap-12 pt-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-24">
            <p className="mb-3 text-sm font-medium text-ink">On this page</p>
            <ol className="space-y-1 border-l border-ink/10 text-sm">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="-ml-px block border-l border-transparent py-1 pl-4 text-ink/55 transition-colors hover:border-ink/40 hover:text-ink">
                    <span className="tabular-nums text-ink/35">{i + 1}.</span> {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <article className="max-w-3xl">
          <div className="text-[1.05rem] leading-[1.8] text-ink/75">{intro}</div>
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-24 pt-10">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink">
                <span className="tabular-nums text-ink/35">{i + 1}.</span> {s.title}
              </h2>
              <div className="legal-body mt-4 space-y-4 text-[1.02rem] leading-[1.8] text-ink/75">{s.body}</div>
            </section>
          ))}
          <div className="mt-14 rounded-2xl bg-white p-6 ring-1 ring-ink/[0.08]">
            <p className="font-display text-lg font-semibold">Questions about this page</p>
            <p className="mt-1 text-[0.95rem] text-ink/60">
              Send us a message through our{" "}
              <Link href="/contact" className="font-medium text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink">
                contact page
              </Link>{" "}
              and we will get back to you.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
