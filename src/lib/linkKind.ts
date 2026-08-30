export type LinkKind =
  | "github"
  | "pypi"
  | "blog"
  | "email"
  | "archive"
  | "web";

/** Classify a link by its destination / label so it can be colored by type. */
export function linkKind(href: string, label?: string): LinkKind {
  const h = href.toLowerCase();
  const l = (label ?? "").toLowerCase();
  if (h.includes("github.com")) return "github";
  if (h.includes("pypi.org") || l === "pypi") return "pypi";
  if (h.startsWith("mailto:")) return "email";
  if (h.includes("archive.shivmehta.com")) return "archive";
  if (h.startsWith("/")) return "blog"; // internal (blog write-ups)
  return "web"; // any other external site
}

const kindClass: Record<LinkKind, string> = {
  github: "lk-github",
  pypi: "lk-pypi",
  blog: "lk-blog",
  email: "lk-email",
  archive: "lk-archive",
  web: "lk-web",
};

export function linkClass(href: string, label?: string): string {
  return kindClass[linkKind(href, label)];
}
