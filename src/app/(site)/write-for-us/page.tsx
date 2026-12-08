import type { Metadata } from "next";
import { getDepartments } from "@/lib/queries";
import { WriteForUsForm } from "@/components/site/WriteForUsForm";
import { BadgeCheck, FileText, MessagesSquare, PenLine, Send, Users } from "lucide-react";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Write for us",
  description: "Pitch an opinion piece, feature or industry insight to SupremeInsight.",
};

const LOOKING_FOR = [
  { icon: PenLine, title: "A clear argument", text: "Opinion and analysis with a point of view, backed by experience or evidence." },
  { icon: Users, title: "First-hand experience", text: "Lessons from leading churches, companies, classrooms, studios and teams." },
  { icon: BadgeCheck, title: "Original work", text: "Pieces written for SupremeInsight and not published anywhere else." },
];

const STEPS = [
  { icon: Send, title: "Send your pitch", text: "Fill in the form below. A summary is enough, no finished draft needed." },
  { icon: MessagesSquare, title: "We review it", text: "Our editors read every pitch and reply within 10 working days if it is a fit." },
  { icon: FileText, title: "Write and publish", text: "We agree the angle and length, edit together, then publish under your name." },
];

export default async function WriteForUsPage() {
  const departments = await getDepartments();

  return (
    <div className="pb-4">
      {/* Hero */}
      <section className="container-x pt-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/bible.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
          <div className="relative max-w-2xl px-6 py-14 md:px-12 md:py-20">
            <span className="text-sm font-medium text-white/60">Write for us</span>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-5xl">
              Share your perspective with the Christian marketplace
            </h1>
            <p className="mt-4 text-lg text-white/70">
              We publish commentary and insight from leaders, pastors, founders and professionals. Tell us what you want to write.
            </p>
            <a href="#pitch" className="btn mt-8 bg-white px-6 text-ink hover:bg-white/90">
              Start your pitch
            </a>
          </div>
        </div>
      </section>

      {/* What we look for + process */}
      <section className="container-x grid gap-12 py-16 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">What we look for</h2>
          <ul className="mt-6 space-y-5">
            {LOOKING_FOR.map((l) => (
              <li key={l.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink/[0.04] text-ink/60">
                  <l.icon size={18} />
                </span>
                <span>
                  <span className="block font-display font-semibold">{l.title}</span>
                  <span className="mt-0.5 block text-[0.95rem] leading-relaxed text-ink/60">{l.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">How it works</h2>
          <ol className="mt-6 space-y-5">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 font-display text-sm font-semibold tabular-nums text-ink/60">
                  {i + 1}
                </span>
                <span>
                  <span className="block font-display font-semibold">{s.title}</span>
                  <span className="mt-0.5 block text-[0.95rem] leading-relaxed text-ink/60">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Form */}
      <section id="pitch" className="container-x scroll-mt-24">
        <div className="rounded-[2rem] bg-white p-6 ring-1 ring-ink/[0.08] md:p-12">
          <div className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight">Pitch your piece</h2>
            <p className="mt-2 text-ink/60">It takes about five minutes. Fields marked optional can be left blank.</p>
          </div>
          <WriteForUsForm topics={departments.map((d) => ({ id: d.id, name: d.name }))} />
        </div>
      </section>
    </div>
  );
}
