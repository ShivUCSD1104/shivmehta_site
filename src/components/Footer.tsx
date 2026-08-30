import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto max-w-content px-5 py-10">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[12px] text-faint">
          {profile.links.map((link, i) => (
            <span key={link.label} className="flex items-center gap-4">
              {i > 0 && <span aria-hidden className="text-line">·</span>}
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="transition-colors hover:text-accent"
              >
                {link.label.toLowerCase()}
              </a>
            </span>
          ))}
        </div>
        <p className="mt-4 font-mono text-[12px] text-faint">
          © {new Date().getFullYear()} {profile.name} · built with Next.js, deployed on GitHub Pages
        </p>
      </div>
    </footer>
  );
}
