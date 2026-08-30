import katex from "katex";
import "katex/dist/katex.min.css";
import type { TimelineEntry as Entry } from "@/data/timeline";
import { TimelineEntry } from "./TimelineEntry";

interface Props {
  title: string;
  subtitle?: string;
  entries: Entry[];
}

export function Timeline({ title, subtitle, entries }: Props) {
  const sorted = [...entries].sort((a, b) => b.sortKey - a.sortKey);

  return (
    <section className="mx-auto max-w-content px-5 py-6">
      <div className="mb-8 flex items-baseline justify-between border-b border-line pb-3">
        <h2 className="inline-flex items-center gap-2 font-mono text-[13px] uppercase tracking-[0.16em] text-muted">
          <span
            aria-hidden
            className="inline-block h-2 w-2 rounded-[2px]"
            style={{ background: "var(--link-archive)" }}
          />
          {title}
        </h2>
        {subtitle && (
          <span className="font-mono text-[12px] text-faint">{subtitle}</span>
        )}
      </div>

      <ol>
        {sorted.map((entry, i) => {
          const mathHtml = entry.math
            ? katex.renderToString(entry.math, {
                throwOnError: false,
                displayMode: false,
              })
            : undefined;

          return (
            <TimelineEntry
              key={`${entry.heading}-${entry.start}`}
              entry={entry}
              mathHtml={mathHtml}
              isLast={i === sorted.length - 1}
            />
          );
        })}
      </ol>
    </section>
  );
}
