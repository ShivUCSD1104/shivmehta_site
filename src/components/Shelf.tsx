import { reading, categoryColor } from "@/data/reading";

// A tiny bookshelf tucked in a disclosure: click "Stuff to checkout:" to reveal
// category-colored spines that lift and reveal title/author on hover. Each spine
// links out. Pure CSS (details/summary + hover), so it stays a server component.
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

      <div className="mt-3 flex items-end gap-1.5 border-b border-line pb-px">
        {reading.map((b) => {
          const color = categoryColor[b.category] ?? "var(--muted)";
          return (
            <a
              key={b.title}
              href={b.url}
              target="_blank"
              rel="noreferrer"
              className="group/spine relative block"
              title={`${b.title} — ${b.author}`}
            >
              <div
                className="flex h-[70px] w-[19px] items-center justify-center overflow-hidden rounded-t-[3px] border border-b-0 text-[9px] font-medium leading-none transition-transform duration-200 group-hover/spine:-translate-y-1"
                style={{
                  color,
                  borderColor: color,
                  writingMode: "vertical-rl",
                }}
              >
                <span className="max-h-[62px] overflow-hidden whitespace-nowrap">
                  {b.title}
                </span>
              </div>
              <div className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 hidden -translate-x-1/2 whitespace-nowrap rounded border border-line bg-paper px-2 py-1 text-[11px] shadow-sm group-hover/spine:block">
                <span className="font-medium text-ink">{b.title}</span>
                <span className="text-faint"> — {b.author}</span>
              </div>
            </a>
          );
        })}
      </div>
    </details>
  );
}
