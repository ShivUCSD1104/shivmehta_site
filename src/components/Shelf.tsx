import { reading, categoryColor } from "@/data/reading";
import { BookSpine } from "./BookSpine";

// A tiny bookshelf tucked in a disclosure: click "Worth your time:" to reveal
// category-colored spines that lift and show a link preview on hover.
export function Shelf() {
  return (
    <details className="group mt-8">
      <summary className="flex w-fit cursor-pointer list-none items-center gap-1.5 rounded-sm bg-[color:var(--highlight)] px-1.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-opacity hover:opacity-80 [&::-webkit-details-marker]:hidden">
        <span
          aria-hidden
          className="text-[8px] transition-transform duration-200 group-open:rotate-90"
        >
          ▶
        </span>
        Worth your time:
      </summary>

      <div className="mt-3 flex items-end gap-2 border-b border-line pb-px">
        {reading.map((b) => (
          <BookSpine
            key={b.title}
            book={b}
            color={categoryColor[b.category] ?? "var(--muted)"}
          />
        ))}
      </div>
    </details>
  );
}
