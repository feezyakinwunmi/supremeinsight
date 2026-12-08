import Link from "next/link";
import { ArrowRight, PenLine } from "lucide-react";
import { topicHref } from "@/lib/topics";
import type { Department } from "@/lib/types";
import { Logo } from "./Header";
import { SocialIcons } from "./SocialIcons";

const COMPANY = [
  { href: "/about", label: "About us" },
  { href: "/opinion", label: "Opinion & Analysis" },
  { href: "/newsletter", label: "Newsletter" },
  { href: "/write-for-us", label: "Write for us" },
  { href: "/contact", label: "Contact" },
  { href: "/search", label: "Search" },
];

const LEGAL = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
];

export function Footer({ departments }: { departments: Department[] }) {
  return (
    <footer className="mt-24 bg-ink text-white/65">
      <div className="container-x">
        {/* Contributor band */}
        <div className="flex flex-col gap-5 border-b border-white/10 py-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-white/70">
              <PenLine size={18} />
            </span>
            <div>
              <p className="font-display text-lg font-semibold text-white">Have a story or perspective to share</p>
              <p className="mt-1 text-sm text-white/55">We welcome pitches from leaders, pastors, founders and professionals.</p>
            </div>
          </div>
          <Link href="/write-for-us" className="btn shrink-0 bg-white px-6 text-ink hover:bg-white/90">
            Write for us <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-[1.3fr_2fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              An independent publication exploring the issues, developments and opportunities shaping the Christian marketplace.
            </p>
            <SocialIcons className="mt-6" />
            <Link href="/newsletter" className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-white/80">
              Get the newsletter <ArrowRight size={15} />
            </Link>
          </div>

          <div>
            <h4 className="mb-4 font-display text-sm font-semibold text-white">Topics</h4>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {departments.map((d) => (
                <li key={d.id}>
                  <Link href={topicHref(d.slug)} className="transition-colors hover:text-white">
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-display text-sm font-semibold text-white">Company</h4>
            <ul className="space-y-2.5 text-sm">
              {COMPANY.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} SupremeInsight. All rights reserved.</p>
          <ul className="flex gap-5">
            {LEGAL.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
