import { profile } from "@/data/profile";
import { linkClass } from "@/lib/linkKind";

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
                className={`transition-opacity hover:opacity-70 ${linkClass(link.href, link.label)}`}
              >
                {link.label.toLowerCase()}
              </a>
            </span>
          ))}
        </div>
        <p className="mt-4 font-mono text-[12px] text-faint">
          © {new Date().getFullYear()} {profile.name} · built with{" "}
          <a
            href="https://nextjs.org"
            target="_blank"
            rel="noreferrer"
            className={`transition-opacity hover:opacity-70 ${linkClass("https://nextjs.org")}`}
          >
            Next.js
          </a>
          , deployed on{" "}
          <a
            href="https://pages.github.com"
            target="_blank"
            rel="noreferrer"
            className={`transition-opacity hover:opacity-70 ${linkClass("https://pages.github.com")}`}
          >
            GitHub Pages
          </a>
        </p>
      </div>
    </footer>
  );
}
