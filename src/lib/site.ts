// Site-wide details. Replace the placeholder social links with the real profile
// URLs when the accounts are ready. Leave a link as "" to hide that icon.

export type SocialKey = "x" | "facebook" | "instagram" | "linkedin" | "youtube";

export const SOCIALS: { key: SocialKey; label: string; href: string }[] = [
  { key: "x", label: "X (Twitter)", href: "https://x.com/" },
  { key: "facebook", label: "Facebook", href: "https://facebook.com/" },
  { key: "instagram", label: "Instagram", href: "https://instagram.com/" },
  { key: "linkedin", label: "LinkedIn", href: "https://linkedin.com/" },
  { key: "youtube", label: "YouTube", href: "https://youtube.com/" },
];

export const LEGAL_UPDATED = "8 December 2026";
