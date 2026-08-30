// Deterministic per-tag color drawn from the typed-link palette.
const TAG_COLORS = [
  "var(--link-github)",
  "var(--link-web)",
  "var(--link-email)",
  "var(--link-blog)",
  "var(--link-pypi)",
  "var(--link-archive)",
];

export function tagColor(tag: string): string {
  let h = 0;
  for (let i = 0; i < tag.length; i++) h = (h * 31 + tag.charCodeAt(i)) >>> 0;
  return TAG_COLORS[h % TAG_COLORS.length];
}
