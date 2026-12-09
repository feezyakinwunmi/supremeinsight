import Link from "next/link";
import { ChevronDown, CircleHelp, Mail } from "lucide-react";

type QA = { q: string; a: string; link?: { href: string; label: string } };

const FAQS: QA[] = [
  {
    q: "What is SupremeInsight?",
    a: "An independent publication covering the issues, developments and opportunities shaping the Christian marketplace, from the pulpit to the boardroom and the classroom to the studio.",
    link: { href: "/about", label: "More about us" },
  },
  {
    q: "Is it free to read?",
    a: "Yes. Every article, interview and opinion piece on the site is free to read. No account is needed.",
  },
  {
    q: "How does the newsletter work?",
    a: "Pick the topics you care about and we send one short email each time a new story goes live in them. We never share your email, and you can unsubscribe with one click.",
    link: { href: "/newsletter", label: "Choose your topics" },
  },
  {
    q: "Can I write for SupremeInsight?",
    a: "We welcome opinion, analysis and first-hand insight from people working where faith meets the marketplace. Send a short pitch; no finished draft is needed. Our editors reply within 10 working days if it is a fit.",
    link: { href: "/write-for-us", label: "Pitch a story" },
  },
  {
    q: "Are you tied to a church or denomination?",
    a: "No. We are editorially independent. Our stories are written from a Christian perspective, and we follow the story rather than any agenda.",
  },
  {
    q: "How do I advertise, partner or report a correction?",
    a: "Send us a message through the contact page and the right person on our team will get back to you.",
    link: { href: "/contact", label: "Contact us" },
  },
];

export function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <section id="faq" className="container-x scroll-mt-20 pt-16">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-brand">
            <CircleHelp size={16} /> FAQ
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">Questions readers ask</h2>
          <p className="mt-3 text-ink/60">Quick answers about reading, subscribing and contributing to SupremeInsight.</p>
          <div className="mt-8 overflow-hidden rounded-2xl bg-ink">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/bible.jpg" alt="" loading="lazy" className="h-40 w-full object-cover opacity-80" />
            <div className="p-5">
              <p className="font-display font-semibold text-white">Still have a question?</p>
              <p className="mt-1 text-sm text-white/60">Our team reads every message.</p>
              <Link href="/contact" className="btn mt-4 bg-white px-5 text-ink hover:bg-white/90">
                <Mail size={16} /> Get in touch
              </Link>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <details
              key={f.q}
              open={i === 0}
              className="group rounded-2xl bg-white ring-1 ring-ink/[0.08] transition-shadow open:shadow-card"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink/[0.04] text-ink/60 transition group-open:rotate-180 group-open:bg-ink group-open:text-white">
                  <ChevronDown size={16} />
                </span>
              </summary>
              <div className="px-5 pb-5 text-[0.95rem] leading-relaxed text-ink/65">
                <p>{f.a}</p>
                {f.link && (
                  <Link href={f.link.href} className="mt-3 inline-flex text-sm font-semibold text-brand hover:underline">
                    {f.link.label}
                  </Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
