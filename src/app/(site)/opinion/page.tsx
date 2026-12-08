import type { Metadata } from "next";
import Link from "next/link";
import { getDepartments, getLatestPosts } from "@/lib/queries";
import { OPINION_SLUG } from "@/lib/topics";
import { formatDate } from "@/lib/utils";
import type { PostCardData } from "@/lib/types";
import { NewsletterSignup } from "@/components/site/NewsletterSignup";
import { ArrowLeft, ArrowRight, Mail, PenLine } from "lucide-react";

export const revalidate = 60;

const PAGE_SIZE = 10;

export const metadata: Metadata = {
  title: "Opinion & Analysis",
  description: "Editorials, interviews, commentary and industry insights from across the Christian marketplace.",
};

function initial(name?: string | null) {
  return (name ?? "").trim().charAt(0).toUpperCase() || "S";
}

function Byline({ post, size = "sm" }: { post: PostCardData; size?: "sm" | "lg" }) {
  const name = post.author?.full_name ?? "SupremeInsight";
  const big = size === "lg";
  return (
    <div className="flex items-center gap-3">
      <span
        className={`flex shrink-0 items-center justify-center rounded-full bg-ink/[0.06] font-display font-semibold text-ink/70 ${
          big ? "h-10 w-10 text-base" : "h-8 w-8 text-sm"
        }`}
      >
        {initial(post.author?.full_name)}
      </span>
      <div className="min-w-0 leading-tight">
        <p className={`font-medium text-ink ${big ? "text-[0.95rem]" : "text-sm"}`}>{name}</p>
        <p className="mt-0.5 text-xs tabular-nums text-ink/50">
          {[post.published_at ? formatDate(post.published_at) : null, `${post.reading_minutes} min read`].filter(Boolean).join(" · ")}
        </p>
      </div>
    </div>
  );
}

function LeadPiece({ post }: { post: PostCardData }) {
  return (
    <Link href={`/post/${post.slug}`} className="group grid gap-8 md:grid-cols-[1.1fr_1fr] md:items-center">
      <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#ecebe7]">
        {post.cover_image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.cover_image}
            alt=""
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        )}
      </div>
      <div>
        <p className="text-sm font-medium text-brand">Lead opinion</p>
        <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.15] tracking-tight transition-colors group-hover:text-brand md:text-4xl">
          {post.title}
        </h2>
        {post.excerpt && (
          <p className="mt-5 border-l-2 border-brand/60 pl-5 font-display text-lg leading-relaxed text-ink/70">{post.excerpt}</p>
        )}
        <div className="mt-7">
          <Byline post={post} size="lg" />
        </div>
      </div>
    </Link>
  );
}

function OpinionRow({ post }: { post: PostCardData }) {
  return (
    <li>
      <Link href={`/post/${post.slug}`} className="group grid grid-cols-[1fr_auto] gap-6 py-7">
        <div className="min-w-0">
          <Byline post={post} />
          <h3 className="mt-4 font-display text-xl font-semibold leading-snug tracking-tight transition-colors group-hover:text-brand md:text-2xl">
            {post.title}
          </h3>
          {post.excerpt && <p className="mt-2 line-clamp-2 text-[0.95rem] leading-relaxed text-ink/60">{post.excerpt}</p>}
        </div>
        {post.cover_image && (
          <div className="mt-1 h-24 w-24 overflow-hidden rounded-xl bg-[#ecebe7] sm:h-28 sm:w-36">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.cover_image} alt="" loading="lazy" className="h-full w-full object-cover" />
          </div>
        )}
      </Link>
    </li>
  );
}

export default async function OpinionPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page } = await searchParams;
  const departments = await getDepartments();
  const dept = departments.find((d) => d.slug === OPINION_SLUG) ?? null;

  const pageNo = Math.max(1, Number.parseInt(page ?? "1", 10) || 1);
  // fetch one extra to know whether there is a next page
  const rows = dept ? await getLatestPosts(PAGE_SIZE + 1, dept.id, (pageNo - 1) * PAGE_SIZE) : [];
  const posts = rows.slice(0, PAGE_SIZE);
  const hasNext = rows.length > PAGE_SIZE;
  const lead = pageNo === 1 ? posts[0] : undefined;
  const others = lead ? posts.slice(1) : posts;

  return (
    <div className="container-x py-10 md:py-14">
      {/* Masthead */}
      <header className="border-b border-ink/10 pb-10">
        <p className="text-sm font-medium text-ink/50">Commentary</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-6xl">Opinion &amp; Analysis</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/60">
          {dept?.description ?? "Editorials, interviews, commentary and industry insights."} Arguments worth reading, from people
          working where faith meets the marketplace.
        </p>
      </header>

      {posts.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-ink/15 py-20 text-center">
          <p className="font-display text-lg font-semibold">No opinion pieces yet</p>
          <p className="mt-1 text-ink/55">Subscribe and we&apos;ll email you when the first one is published.</p>
          <Link href="/newsletter" className="btn btn-ghost mt-6">
            Get the newsletter
          </Link>
        </div>
      ) : (
        <>
          {lead && (
            <section className="border-b border-ink/10 py-12">
              <LeadPiece post={lead} />
            </section>
          )}

          <div className="grid gap-12 pt-6 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
            <div className="min-w-0">
              {others.length > 0 ? (
                <>
                  <h2 className="pt-4 font-display text-xl font-semibold tracking-tight">Latest commentary</h2>
                  <ul className="divide-y divide-ink/10">
                    {others.map((p) => (
                      <OpinionRow key={p.id} post={p} />
                    ))}
                  </ul>
                </>
              ) : (
                <p className="pt-6 text-ink/55">More commentary is on the way.</p>
              )}

              {(pageNo > 1 || hasNext) && (
                <nav className="mt-6 flex justify-between border-t border-ink/10 pt-6">
                  {pageNo > 1 ? (
                    <Link href={`/opinion?page=${pageNo - 1}`} className="btn btn-ghost">
                      <ArrowLeft size={16} /> Newer
                    </Link>
                  ) : (
                    <span />
                  )}
                  {hasNext && (
                    <Link href={`/opinion?page=${pageNo + 1}`} className="btn btn-ghost">
                      Older <ArrowRight size={16} />
                    </Link>
                  )}
                </nav>
              )}
            </div>

            <aside className="space-y-5 pt-4 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl bg-white p-5 ring-1 ring-ink/[0.08]">
                <PenLine size={18} className="text-ink/45" />
                <h3 className="mt-3 font-display text-lg font-semibold">Have an argument to make</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink/60">
                  We publish commentary from leaders, pastors, founders and professionals. Send us your pitch.
                </p>
                <Link href="/write-for-us" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-brand">
                  Pitch an opinion piece <ArrowRight size={15} />
                </Link>
              </div>

              <div className="rounded-2xl bg-ink p-5">
                <Mail size={18} className="text-white/60" />
                <h3 className="mt-3 font-display text-lg font-semibold text-white">Opinion in your inbox</h3>
                <p className="mb-4 mt-1 text-sm text-white/60">One email when a new piece is published.</p>
                <NewsletterSignup
                  departments={departments.map((d) => ({ id: d.id, name: d.name, color: d.color }))}
                  defaultDepartmentId={dept?.id}
                  showTopics={false}
                  tone="dark"
                />
              </div>
            </aside>
          </div>
        </>
      )}
    </div>
  );
}
