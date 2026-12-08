import { SOCIALS, type SocialKey } from "@/lib/site";

// Simple monochrome brand marks, drawn at one size so they sit in a neat row.
const PATHS: Record<SocialKey, string> = {
  x: "M17.53 3H20.6l-6.7 7.66L21.8 21h-6.17l-4.83-6.32L5.27 21H2.2l7.17-8.2L1.8 3h6.33l4.37 5.78L17.53 3Zm-1.08 16.17h1.7L7.62 4.74H5.8l10.65 14.43Z",
  facebook:
    "M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43h1.56V4.63a20.9 20.9 0 0 0-2.27-.12c-2.25 0-3.79 1.37-3.79 3.9v2.15H7.92v2.94h2.54V21h3.04Z",
  instagram:
    "M12 7.38a4.62 4.62 0 1 0 0 9.24 4.62 4.62 0 0 0 0-9.24Zm0 7.62a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm5.88-7.8a1.08 1.08 0 1 1-2.16 0 1.08 1.08 0 0 1 2.16 0ZM12 4.62c2.4 0 2.69.01 3.64.05 2.44.11 3.58 1.27 3.69 3.69.04.95.05 1.23.05 3.64s-.01 2.69-.05 3.64c-.11 2.42-1.25 3.58-3.69 3.69-.95.04-1.23.05-3.64.05s-2.69-.01-3.64-.05c-2.45-.11-3.58-1.27-3.69-3.69-.04-.95-.05-1.23-.05-3.64s.01-2.69.05-3.64c.11-2.42 1.25-3.58 3.69-3.69.95-.04 1.24-.05 3.64-.05ZM12 3c-2.44 0-2.75.01-3.71.05-3.27.15-5.09 1.97-5.24 5.24C3.01 9.25 3 9.56 3 12s.01 2.75.05 3.71c.15 3.27 1.97 5.09 5.24 5.24.96.04 1.27.05 3.71.05s2.75-.01 3.71-.05c3.27-.15 5.09-1.97 5.24-5.24.04-.96.05-1.27.05-3.71s-.01-2.75-.05-3.71c-.15-3.26-1.96-5.09-5.24-5.24C14.75 3.01 14.44 3 12 3Z",
  linkedin:
    "M6.94 8.5H3.56V20.5h3.38V8.5ZM5.25 3a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94ZM20.44 13.6c0-3.22-1.72-4.72-4.02-4.72-1.85 0-2.68 1.02-3.15 1.73V8.5H9.9c.04.98 0 12 0 12h3.37v-6.7c0-.36.03-.72.13-.98.29-.72.95-1.46 2.06-1.46 1.45 0 2.03 1.1 2.03 2.72v6.42h3.37l-.42-6.9Z",
  youtube:
    "M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42A2.5 2.5 0 0 0 2.42 7.2C2 8.76 2 12 2 12s0 3.24.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.24 22 12 22 12s0-3.24-.42-4.81ZM10 15V9l5.2 3-5.2 3Z",
};

export function SocialIcons({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const links = SOCIALS.filter((s) => s.href);
  if (!links.length) return null;
  const item =
    tone === "dark"
      ? "border-white/15 text-white/60 hover:border-white/40 hover:text-white"
      : "border-ink/10 text-ink/50 hover:border-ink/30 hover:text-ink";
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="SupremeInsight on social media">
      {links.map((s) => (
        <li key={s.key}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            title={s.label}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${item}`}
          >
            <svg viewBox="0 0 24 24" width={16} height={16} fill="currentColor" aria-hidden>
              <path d={PATHS[s.key]} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
