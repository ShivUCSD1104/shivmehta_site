import { profile } from "@/data/profile";
import { linkClass } from "@/lib/linkKind";
import { Shelf } from "./Shelf";

export function Hero() {
  return (
    <section className="mx-auto max-w-content px-5 pt-16 pb-12 sm:pt-20">
      <h1 className="font-display text-[26px] font-bold tracking-tight text-ink sm:text-[30px]">
        {profile.wordmark}
      </h1>
      <p className="mt-3 max-w-xl text-balance font-serif text-[16px] leading-relaxed text-muted">
        {profile.tagline}{" "}
        <span className="whitespace-nowrap">
          →{" "}
          <a
            href="https://www.youtube.com/watch?v=0HqUYpGQIfs"
            target="_blank"
            rel="noreferrer"
            className={`underline decoration-line underline-offset-2 transition-opacity hover:opacity-70 ${linkClass("https://www.youtube.com/watch?v=0HqUYpGQIfs")}`}
          >
            Emergent Complexity
          </a>
        </span>
      </p>

      <p className="mt-2 font-serif text-[15px] text-muted">
        <a
          href="/blog/generative-structuralism"
          className={`underline decoration-line underline-offset-2 transition-opacity hover:opacity-70 ${linkClass("/blog/generative-structuralism")}`}
        >
          what motivates me
        </a>
      </p>

      <p className="mt-2 font-serif text-[14px] text-faint">
        {profile.archive.note}{" "}
        <a
          href={profile.archive.href}
          target="_blank"
          rel="noreferrer"
          className={`underline decoration-line underline-offset-2 transition-opacity hover:opacity-70 ${linkClass(profile.archive.href)}`}
        >
          {profile.archive.display}
        </a>
      </p>

      <Shelf />

      <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
        {profile.links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className={`inline-flex items-baseline gap-1.5 font-mono text-[13px] transition-opacity hover:opacity-70 ${linkClass(link.href, link.label)}`}
            >
              <span>{link.label}</span>
              <span aria-hidden>↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
