"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { formatDate } from "@/lib/utils";
import { ChevronDown, ExternalLink, Inbox, Loader2, Mail, Save } from "lucide-react";

export type PitchStatus = "new" | "reviewing" | "accepted" | "declined";

export type Pitch = {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  location: string | null;
  role_title: string;
  bio: string;
  department_id: string | null;
  department: { name: string } | null;
  piece_type: string;
  pitch_title: string;
  pitch_summary: string;
  why_you: string;
  writing_samples: string | null;
  social_links: string | null;
  published_before: boolean;
  frequency: string;
  status: PitchStatus;
  staff_notes: string | null;
  created_at: string;
};

const STATUSES: { key: PitchStatus; label: string; dot: string }[] = [
  { key: "new", label: "New", dot: "bg-brand" },
  { key: "reviewing", label: "Reviewing", dot: "bg-amber-500" },
  { key: "accepted", label: "Accepted", dot: "bg-emerald-600" },
  { key: "declined", label: "Declined", dot: "bg-ink/30" },
];

function Linkify({ text }: { text: string }) {
  return (
    <ul className="space-y-1">
      {text
        .split(/\n|,\s*/)
        .map((s) => s.trim())
        .filter(Boolean)
        .map((s, i) => {
          const url = /^https?:\/\//i.test(s) ? s : /^[\w-]+\.[\w.-]+/.test(s) ? `https://${s}` : null;
          return (
            <li key={i} className="break-all">
              {url ? (
                <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink">
                  {s} <ExternalLink size={12} className="shrink-0 text-ink/40" />
                </a>
              ) : (
                s
              )}
            </li>
          );
        })}
    </ul>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-medium text-ink/45">{label}</p>
      <div className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-ink/85">{children}</div>
    </div>
  );
}

function PitchCard({ pitch, onChange }: { pitch: Pitch; onChange: (p: Pitch) => void }) {
  const [open, setOpen] = useState(pitch.status === "new");
  const [notes, setNotes] = useState(pitch.staff_notes ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const status = STATUSES.find((s) => s.key === pitch.status) ?? STATUSES[0];

  async function update(patch: Partial<Pick<Pitch, "status" | "staff_notes">>) {
    setBusy(true);
    setError("");
    const { error: err } = await createClient()
      .from("contributor_pitches")
      .update({ ...patch, updated_at: new Date().toISOString() })
      .eq("id", pitch.id);
    setBusy(false);
    if (err) return setError(err.message);
    onChange({ ...pitch, ...patch });
  }

  const subject = encodeURIComponent(`Your SupremeInsight pitch: ${pitch.pitch_title}`);

  return (
    <li className={`rounded-2xl border border-ink/10 bg-white ${pitch.status === "declined" ? "opacity-70" : ""}`}>
      <button type="button" onClick={() => setOpen((o) => !o)} className="flex w-full items-start gap-4 p-5 text-left" aria-expanded={open}>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 text-xs text-ink/50">
            <span className={`h-2 w-2 rounded-full ${status.dot}`} />
            {status.label} &middot; {formatDate(pitch.created_at)} &middot; {pitch.department?.name ?? "No topic"} &middot; {pitch.piece_type}
          </p>
          <p className="mt-1.5 font-display text-lg font-semibold leading-snug">{pitch.pitch_title}</p>
          <p className="mt-0.5 text-sm text-ink/60">
            {pitch.full_name} <span className="text-ink/40">&middot; {pitch.role_title}</span>
          </p>
        </div>
        <ChevronDown size={18} className={`mt-1 shrink-0 text-ink/40 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="border-t border-ink/[0.07] p-5">
          <div className="grid gap-6 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <div className="space-y-5">
              <Detail label="Pitch summary">{pitch.pitch_summary}</Detail>
              <Detail label="Why they should write it">{pitch.why_you}</Detail>
              <Detail label="Bio">{pitch.bio}</Detail>
            </div>
            <div className="space-y-5 rounded-xl bg-paper p-4">
              <Detail label="Email">
                <a href={`mailto:${pitch.email}`} className="underline decoration-ink/25 underline-offset-4">
                  {pitch.email}
                </a>
              </Detail>
              {pitch.phone && <Detail label="Phone">{pitch.phone}</Detail>}
              {pitch.location && <Detail label="Location">{pitch.location}</Detail>}
              <Detail label="Published before">{pitch.published_before ? "Yes" : "No"}</Detail>
              <Detail label="Wants to write">{pitch.frequency}</Detail>
              {pitch.writing_samples && (
                <Detail label="Writing samples">
                  <Linkify text={pitch.writing_samples} />
                </Detail>
              )}
              {pitch.social_links && (
                <Detail label="Social profiles">
                  <Linkify text={pitch.social_links} />
                </Detail>
              )}
            </div>
          </div>

          <div className="mt-6 border-t border-ink/[0.07] pt-5">
            <label className="block">
              <span className="text-xs font-medium text-ink/45">Notes for the team (only staff can see these)</span>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                className="field mt-1 resize-y"
                placeholder="Who is handling it, next steps, deadline…"
              />
            </label>

            {error && <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-medium text-ink/45">Status</span>
              {STATUSES.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  disabled={busy}
                  onClick={() => update({ status: s.key })}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    pitch.status === s.key ? "border-ink bg-ink text-white" : "border-ink/15 text-ink/65 hover:border-ink/40"
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
                  {s.label}
                </button>
              ))}
              <span className="flex-1" />
              <button
                type="button"
                disabled={busy || notes === (pitch.staff_notes ?? "")}
                onClick={() => update({ staff_notes: notes.trim() || null })}
                className="btn btn-ghost !px-3 !py-1.5 !text-xs"
              >
                {busy ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} Save notes
              </button>
              <a href={`mailto:${pitch.email}?subject=${subject}`} className="btn btn-dark !px-3 !py-1.5 !text-xs">
                <Mail size={14} /> Reply
              </a>
            </div>
          </div>
        </div>
      )}
    </li>
  );
}

export function PitchesList({ initial }: { initial: Pitch[] }) {
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState<PitchStatus | "all">("new");

  const count = (k: PitchStatus) => items.filter((p) => p.status === k).length;
  const visible = filter === "all" ? items : items.filter((p) => p.status === filter);

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {[...STATUSES.map((s) => ({ key: s.key, label: `${s.label} (${count(s.key)})` })), { key: "all" as const, label: `All (${items.length})` }].map(
          (t) => (
            <button
              key={t.key}
              onClick={() => setFilter(t.key)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold ${filter === t.key ? "bg-ink text-white" : "bg-white text-ink/60 hover:text-ink"}`}
            >
              {t.label}
            </button>
          ),
        )}
      </div>

      {visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-ink/15 bg-white py-14 text-center text-ink/50">
          <Inbox className="mx-auto mb-2" />
          {filter === "new" ? "No new pitches." : "Nothing here."}
        </div>
      ) : (
        <ul className="space-y-3">
          {visible.map((p) => (
            <PitchCard key={p.id} pitch={p} onChange={(next) => setItems((list) => list.map((x) => (x.id === next.id ? next : x)))} />
          ))}
        </ul>
      )}
    </div>
  );
}
