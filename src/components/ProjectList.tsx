import type { TimelineEntry as Entry } from "@/data/timeline";
import { linkClass } from "@/lib/linkKind";
import katex from "katex";
import "katex/dist/katex.min.css";

interface Props {
  title: string;
  subtitle?: string;
  entries: Entry[];
}

export function ProjectList({ title, subtitle, entries }: Props) {
  const sorted = [...entries].sort((a, b) => b.sortKey - a.sortKey);

  return (
    <section className="mx-auto max-w-content px-5 py-6">
      <div className="mb-2 flex items-baseline justify-between border-b border-line pb-3">
        <h2 className="inline-flex items-center gap-2 font-mono text-[13px] uppercase tracking-[0.16em] text-muted">
          <span
            aria-hidden
            className="inline-block h-2 w-2 rounded-[2px]"
            style={{ background: "var(--link-blog)" }}
          />
          {title}
        </h2>
        {subtitle && (
          <span className="font-mono text-[12px] text-faint">{subtitle}</span>
        )}
      </div>

      <div>
        {sorted.map((entry) => (
          <div
            key={entry.heading}
            className="grid grid-cols-1 gap-1 border-b border-line py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] sm:gap-8"
          >
            {/* Left: name + dates + optional preview thumbnails */}
            <div>
              <h3 className="text-[15.5px] font-semibold leading-snug text-ink">
                {entry.heading}
              </h3>
              <p className="mt-1 font-mono text-[12px] text-faint">
                {entry.start} – {entry.end}
              </p>
              {entry.images && entry.images.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {entry.images.map((src) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={src}
                      src={src}
                      alt={`${entry.heading} preview`}
                      loading="lazy"
                      className={`${
                        entry.smallImages ? "max-h-16" : "max-h-28"
                      } max-w-full rounded border border-line`}
                    />
                  ))}
                </div>
              )}
              {entry.math && (
                <div
                  className="mt-2.5 max-h-28 overflow-hidden text-[13px] text-ink [&_.katex-display>.katex]:text-left [&_.katex-display]:my-0 [&_.katex-display]:text-left"
                  dangerouslySetInnerHTML={{
                    __html: katex.renderToString(entry.math, {
                      throwOnError: false,
                      displayMode: true,
                    }),
                  }}
                />
              )}
            </div>

            {/* Right: description + links */}
            <div>
              {entry.summary && (
                <p className="font-serif text-[15px] leading-relaxed text-muted">
                  {entry.summary}
                </p>
              )}
              {entry.links && entry.links.length > 0 && (
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                  {entry.links.map((l) => {
                    const external = l.href.startsWith("http");
                    return (
                      <a
                        key={l.href}
                        href={l.href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noreferrer" : undefined}
                        className={`font-mono text-[12px] transition-opacity hover:opacity-70 ${linkClass(l.href, l.label)}`}
                      >
                        {l.label} {external ? "↗" : "→"}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
