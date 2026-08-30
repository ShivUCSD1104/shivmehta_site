import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section className="mx-auto max-w-content px-5 pt-16 pb-12 sm:pt-20">
      <h1 className="font-display text-[26px] font-bold tracking-tight text-ink sm:text-[30px]">
        {profile.wordmark}
      </h1>
      <p className="mt-3 max-w-xl text-balance text-[15px] leading-relaxed text-muted">
        {profile.tagline}
      </p>

      <p className="mt-2 text-[13px] text-faint">
        {profile.archive.note}{" "}
        <a
          href={profile.archive.href}
          target="_blank"
          rel="noreferrer"
          className="text-accent underline decoration-line underline-offset-2 transition-colors hover:decoration-accent"
        >
          {profile.archive.display}
        </a>
      </p>

      <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
        {profile.links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="group inline-flex items-baseline gap-1.5 font-mono text-[13px] text-ink transition-colors hover:text-accent"
            >
              <span className="text-faint transition-colors group-hover:text-accent">
                {link.label}
              </span>
              <span className="text-muted transition-colors group-hover:text-accent">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
