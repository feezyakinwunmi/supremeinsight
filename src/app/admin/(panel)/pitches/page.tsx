import { requireStaff } from "@/lib/admin";
import { PitchesList, type Pitch } from "@/components/admin/PitchesList";

export const dynamic = "force-dynamic";

export default async function PitchesPage() {
  const { supabase } = await requireStaff();
  const { data, error } = await supabase
    .from("contributor_pitches")
    .select("*, department:departments(name)")
    .order("created_at", { ascending: false })
    .limit(300);

  return (
    <div className="mx-auto max-w-5xl p-4 md:p-8">
      <h1 className="font-display text-3xl font-bold">Pitches</h1>
      <p className="mb-6 mt-1 text-sm text-ink/55">
        Sent through the Write for us page. Review each pitch, keep notes for the team and reply to the writer by email.
      </p>
      {error ? (
        <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
          The pitches table isn&apos;t set up yet. Run <code>supabase/write-for-us.sql</code> in the Supabase SQL editor.
        </p>
      ) : (
        <PitchesList initial={(data ?? []) as Pitch[]} />
      )}
    </div>
  );
}
