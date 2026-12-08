"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { createPortal } from "react-dom";
import { DeptIcon } from "@/lib/departmentIcons";
import { topicHref } from "@/lib/topics";

type Topic = { slug: string; name: string; description: string | null };

const LINKS = [
  { href: "/about", label: "About" },
  { href: "/opinion", label: "Opinion & Analysis" },
  { href: "/newsletter", label: "Newsletter" },
  
];

export function MainNav({ topics }: { topics: Topic[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // desktop topics dropdown
  const [mobile, setMobile] = useState(false); // mobile sheet
  const [mounted, setMounted] = useState(false); // portal target is only available in the browser
  const wrap = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => setMounted(true), []);

  // close everything when the page changes
  useEffect(() => {
    setOpen(false);
    setMobile(false);
  }, [pathname]);

  // Escape and outside click close the dropdown
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMobile(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node))
        setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  // lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  const hoverOpen = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hoverClose = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), 120);
  };

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
  const topicsActive = pathname.startsWith("/section/");
  const linkClass = (active: boolean) =>
    `inline-flex h-9 items-center gap-1.5 rounded-full px-4 transition-colors ${
      active ? "text-ink" : "text-ink/65 hover:bg-ink/[0.04] hover:text-ink"
    }`;

  return (
    <>
      {/* Desktop */}
      <nav
        className="hidden items-center gap-1 text-sm font-medium lg:flex"
        aria-label="Main"
      >
        <div
          ref={wrap}
          className="relative"
          onMouseEnter={hoverOpen}
          onMouseLeave={hoverClose}
        >
          <button
            type="button"
            aria-expanded={open}
            aria-haspopup="true"
            onClick={() => setOpen((o) => !o)}
            className={linkClass(topicsActive || open)}
          >
            Topics
            <ChevronDown
              size={15}
              className={`text-ink/40 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            />
          </button>

          <div
            className={`absolute left-1/2 top-full w-[40rem] -translate-x-1/2 pt-3 transition-[opacity,transform] duration-200 ease-out ${
              open
                ? "pointer-events-auto translate-y-0 opacity-100"
                : "pointer-events-none -translate-y-1 opacity-0"
            }`}
          >
            <div className="overflow-hidden rounded-2xl bg-white shadow-lift ring-1 ring-ink/[0.08]">
              <ul className="grid grid-cols-2 gap-1 p-3">
                {topics.map((t) => (
                  <li key={t.slug}>
                    <Link
                      href={topicHref(t.slug)}
                      className={`flex gap-3 rounded-xl p-3 transition-colors hover:bg-ink/[0.03] ${
                        isActive(topicHref(t.slug)) ? "bg-ink/[0.03]" : ""
                      }`}
                    >
                      <DeptIcon
                        slug={t.slug}
                        size={18}
                        className="mt-0.5 shrink-0 text-ink/45"
                      />
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-ink">
                          {t.name}
                        </span>
                        {t.description && (
                          <span className="mt-0.5 line-clamp-1 block text-xs text-ink/50">
                            {t.description}
                          </span>
                        )}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between border-t border-ink/[0.06] bg-paper px-6 py-3 text-sm">
                <span className="text-ink/55">Every story, newest first</span>
                <Link
                  href="/#stories"
                  className="inline-flex items-center gap-1.5 font-medium text-ink hover:text-brand"
                >
                  Browse all stories <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={linkClass(isActive(l.href))}
            aria-current={isActive(l.href) ? "page" : undefined}
          >
            {l.label}
          </Link>
        ))}

        <Link
          href="/contact"
          className="ml-2 inline-flex h-9 items-center rounded-full bg-ink px-4 text-white transition-colors hover:bg-ink/85"
        >
          Contact
        </Link>
      </nav>

      {/* Mobile trigger */}
      <button
        type="button"
        onClick={() => setMobile(true)}
        aria-label="Open menu"
        aria-expanded={mobile}
        className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/[0.05] lg:hidden"
      >
        <Menu size={20} />
      </button>

      {/* Mobile sheet, portalled to <body> so the header's backdrop blur doesn't trap it */}
      {mounted &&
        createPortal(
          <div
            className={`fixed inset-0 z-50 lg:hidden ${mobile ? "" : "pointer-events-none"}`}
            aria-hidden={!mobile}
          >
            <div
              onClick={() => setMobile(false)}
              className={`absolute inset-0 bg-ink/40 transition-opacity duration-200 ${mobile ? "opacity-100" : "opacity-0"}`}
            />
            <div
              role="dialog"
              aria-label="Menu"
              className={`absolute inset-y-0 right-0 flex w-[min(22rem,100%)] flex-col bg-white transition-transform duration-300 ease-out ${
                mobile ? "translate-x-0" : "translate-x-full"
              }`}
            >
              <div className="flex h-16 items-center justify-between border-b border-ink/[0.06] px-5">
                <span className="font-display text-base font-semibold">
                  Menu
                </span>
                <button
                  type="button"
                  onClick={() => setMobile(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-ink/[0.05]"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-3 py-4">
                <ul className="space-y-1">
                  {[
                    { href: "/", label: "Home" },
                    ...LINKS,
                    { href: "/write-for-us", label: "Write for us" },
                    { href: "/contact", label: "Contact" },
                  ].map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className={`flex h-11 items-center rounded-xl px-3 text-[0.95rem] font-medium transition-colors ${
                          (l.href === "/" ? pathname === "/" : isActive(l.href))
                            ? "bg-ink/[0.04] text-ink"
                            : "text-ink/75 hover:bg-ink/[0.03]"
                        }`}
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                <p className="mb-2 mt-6 px-3 text-sm text-ink/45">Topics</p>
                <ul className="space-y-0.5">
                  {topics.map((t) => (
                    <li key={t.slug}>
                      <Link
                        href={topicHref(t.slug)}
                        className="flex h-10 items-center gap-3 rounded-xl px-3 text-sm text-ink/75 transition-colors hover:bg-ink/[0.03] hover:text-ink"
                      >
                        <DeptIcon
                          slug={t.slug}
                          size={16}
                          className="shrink-0 text-ink/40"
                        />
                        {t.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-ink/[0.06] p-4">
                <Link href="/newsletter" className="btn btn-primary w-full">
                  Get the newsletter
                </Link>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
