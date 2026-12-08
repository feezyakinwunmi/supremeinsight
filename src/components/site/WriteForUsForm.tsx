"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { ArrowRight, CheckCircle2, Loader2, Send } from "lucide-react";

const PIECE_TYPES = ["Opinion or commentary", "Feature article", "Industry insight", "Analysis", "Interview", "Other"];
const FREQUENCIES = ["One-off piece", "Occasional contributor", "Regular columnist"];

type Topic = { id: string; name: string };

const EMPTY = {
  full_name: "",
  email: "",
  phone: "",
  location: "",
  role_title: "",
  bio: "",
  department_id: "",
  piece_type: PIECE_TYPES[0],
  pitch_title: "",
  pitch_summary: "",
  why_you: "",
  writing_samples: "",
  social_links: "",
  published_before: "no",
  frequency: FREQUENCIES[0],
  agree: false,
};

const input =
  "w-full rounded-xl border border-ink/10 bg-paper px-4 py-3 text-[0.95rem] outline-none transition-colors focus:border-ink/40 focus:bg-white focus:ring-4 focus:ring-ink/[0.06]";

function Field({
  label,
  hint,
  optional,
  children,
}: {
  label: string;
  hint?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium text-ink">{label}</span>
        {optional && <span className="text-xs text-ink/40">Optional</span>}
      </span>
      {children}
      {hint && <span className="mt-1.5 block text-xs leading-relaxed text-ink/50">{hint}</span>}
    </label>
  );
}

function Group({ step, title, text, children }: { step: number; title: string; text: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-ink/10 py-10 first:border-t-0 first:pt-0 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10">
      <div>
        <p className="text-sm tabular-nums text-ink/40">0{step}</p>
        <h2 id={`step-${step}`} className="mt-1 font-display text-lg font-semibold text-ink">
          {title}
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-ink/55">{text}</p>
      </div>
      <fieldset aria-labelledby={`step-${step}`} className="min-w-0 space-y-5">
        {children}
      </fieldset>
    </section>
  );
}

export function WriteForUsForm({ topics }: { topics: Topic[] }) {
  const [form, setForm] = useState(EMPTY);
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");

  const set =
    (k: keyof typeof EMPTY) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setState("busy");
    const { error: err } = await createClient().rpc("submit_contributor_pitch", {
      p_full_name: form.full_name,
      p_email: form.email,
      p_phone: form.phone,
      p_location: form.location,
      p_role_title: form.role_title,
      p_bio: form.bio,
      p_department_id: form.department_id || null,
      p_piece_type: form.piece_type,
      p_pitch_title: form.pitch_title,
      p_pitch_summary: form.pitch_summary,
      p_why_you: form.why_you,
      p_writing_samples: form.writing_samples,
      p_social_links: form.social_links,
      p_published_before: form.published_before === "yes",
      p_frequency: form.frequency,
      p_agree: form.agree,
    });
    if (err) {
      setState("idle");
      setError(err.message.startsWith("Please") ? err.message : "Something went wrong. Please try again.");
      return;
    }
    setState("done");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (state === "done") {
    return (
      <div className="flex flex-col items-center py-16 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink/[0.05] text-ink/70">
          <CheckCircle2 size={28} />
        </span>
        <h2 className="mt-5 font-display text-2xl font-semibold">Thank you, your pitch is in</h2>
        <p className="mt-2 max-w-md text-ink/60">
          Our editors read every pitch. If it is a good fit, we will reply to {form.email} within 10 working days.
        </p>
        <Link href="/#stories" className="btn btn-ghost mt-8">
          Keep reading <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit}>
      <Group step={1} title="About you" text="Tell us who you are and the work you do.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full name">
            <input required minLength={2} maxLength={120} value={form.full_name} onChange={set("full_name")} autoComplete="name" className={input} />
          </Field>
          <Field label="Email address">
            <input required type="email" maxLength={254} value={form.email} onChange={set("email")} autoComplete="email" className={input} />
          </Field>
          <Field label="Phone number" optional>
            <input type="tel" maxLength={40} value={form.phone} onChange={set("phone")} autoComplete="tel" className={input} />
          </Field>
          <Field label="City and country" optional>
            <input maxLength={120} value={form.location} onChange={set("location")} placeholder="Lagos, Nigeria" className={input} />
          </Field>
        </div>
        <Field label="Current role and organisation">
          <input
            required
            minLength={2}
            maxLength={160}
            value={form.role_title}
            onChange={set("role_title")}
            placeholder="Founder, Grace Capital"
            className={input}
          />
        </Field>
        <Field label="Short bio" hint="Two or three sentences about your background and expertise. 20 to 1500 characters.">
          <textarea required minLength={20} maxLength={1500} rows={4} value={form.bio} onChange={set("bio")} className={`${input} resize-y`} />
        </Field>
      </Group>

      <Group step={2} title="Your pitch" text="The idea you want to write about and the angle you bring.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Topic">
            <select required value={form.department_id} onChange={set("department_id")} className={input}>
              <option value="" disabled>
                Choose a topic
              </option>
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Type of piece">
            <select value={form.piece_type} onChange={set("piece_type")} className={input}>
              {PIECE_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </Field>
        </div>
        <Field label="Working title">
          <input required minLength={5} maxLength={200} value={form.pitch_title} onChange={set("pitch_title")} className={input} />
        </Field>
        <Field
          label="Summary of your pitch"
          hint="What is the argument or story, and what will readers take away? 50 to 4000 characters."
        >
          <textarea
            required
            minLength={50}
            maxLength={4000}
            rows={6}
            value={form.pitch_summary}
            onChange={set("pitch_summary")}
            className={`${input} resize-y`}
          />
        </Field>
        <Field label="Why are you the right person to write this" hint="Your experience, access or perspective on the subject.">
          <textarea required minLength={20} maxLength={2000} rows={4} value={form.why_you} onChange={set("why_you")} className={`${input} resize-y`} />
        </Field>
      </Group>

      <Group step={3} title="Your writing" text="Help us get a sense of your voice and how often you would like to write.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Have you been published before">
            <select value={form.published_before} onChange={set("published_before")} className={input}>
              <option value="no">No, this would be my first piece</option>
              <option value="yes">Yes, I have been published</option>
            </select>
          </Field>
          <Field label="How often would you like to write">
            <select value={form.frequency} onChange={set("frequency")} className={input}>
              {FREQUENCIES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </Field>
        </div>
        <Field label="Links to your writing" optional hint="Articles, a blog or a portfolio. One link per line.">
          <textarea maxLength={2000} rows={3} value={form.writing_samples} onChange={set("writing_samples")} className={`${input} resize-y`} />
        </Field>
        <Field label="Social profiles" optional hint="LinkedIn, X or a personal website.">
          <input maxLength={1000} value={form.social_links} onChange={set("social_links")} className={input} />
        </Field>
      </Group>

      <div className="border-t border-ink/10 pt-8 md:pl-[16.5rem]">
        <label className="flex items-start gap-3 text-sm leading-relaxed text-ink/70">
          <input
            type="checkbox"
            required
            checked={form.agree}
            onChange={set("agree")}
            className="mt-1 h-4 w-4 shrink-0 rounded border-ink/30 accent-[#111114]"
          />
          <span>
            This pitch is my own original work. I agree to the{" "}
            <Link href="/terms" className="font-medium text-ink underline decoration-ink/25 underline-offset-4">
              Terms of Use
            </Link>{" "}
            and the{" "}
            <Link href="/privacy" className="font-medium text-ink underline decoration-ink/25 underline-offset-4">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {error && <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}
        <button type="submit" disabled={state === "busy"} className="btn btn-primary mt-6 w-full rounded-xl py-3.5 sm:w-auto sm:px-8">
          {state === "busy" ? <Loader2 size={17} className="animate-spin" /> : <Send size={17} />}
          Send my pitch
        </button>
      </div>
    </form>
  );
}
