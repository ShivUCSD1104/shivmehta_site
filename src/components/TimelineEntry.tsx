"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { TimelineEntry as Entry } from "@/data/timeline";
import { linkClass } from "@/lib/linkKind";

interface Props {
  entry: Entry;
  /** Pre-rendered KaTeX HTML (rendered on the server), if the entry has math. */
  mathHtml?: string;
  /** True for the last item, so the spine doesn't run past it. */
  isLast?: boolean;
}

function monogramSize(text: string): string {
  if (text.length >= 4) return "text-[9px]";
  if (text.length === 3) return "text-[11px]";
  if (text.length === 2) return "text-[13px]";
  return "text-[16px]";
}

export function TimelineEntry({ entry, mathHtml, isLast }: Props) {
  const reduce = useReducedMotion();
  const mono = entry.monogram ?? entry.heading.slice(0, 1);

  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`relative pl-14 ${isLast ? "pb-1" : "pb-9"}`}
    >
      {/* Spine — runs from just below this node down to the next. */}
      {!isLast && (
        <span
          aria-hidden
          className="absolute left-[19px] top-11 bottom-0 w-px bg-line"
        />
      )}

      {/* Logo node — real logo if provided, otherwise a monogram tile. */}
      <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center overflow-hidden rounded-md border border-line bg-paper">
        {entry.logo ? (
          <Image
            src={entry.logo}
            alt={`${entry.heading} logo`}
            width={40}
            height={40}
            className="h-full w-full object-contain"
          />
        ) : (
          <span
            className={`font-mono font-medium leading-none text-muted ${monogramSize(mono)}`}
          >
            {mono}
          </span>
        )}
      </span>

      {/* Content */}
      <h3 className="text-[17px] font-semibold leading-snug text-ink">
        {entry.heading}
      </h3>

      <p className="mt-0.5 flex flex-wrap items-baseline leading-snug">
        {entry.subheading && (
          <>
            <span className="font-mono text-[13px] text-muted">
              {entry.subheading}
            </span>
            <span aria-hidden className="px-1.5 text-line">
              ·
            </span>
          </>
        )}
        <span className="font-mono text-[12.5px] text-faint">
          {entry.start} – {entry.end}
        </span>
      </p>

      {entry.summary && (
        <p className="mt-2.5 max-w-prose font-serif text-[15px] leading-relaxed text-muted">
          {entry.summary}
        </p>
      )}

      {mathHtml && (
        <div
          className="mt-2.5 overflow-x-auto text-[15px] text-ink"
          // KaTeX HTML is rendered on the server from a trusted constant.
          dangerouslySetInnerHTML={{ __html: mathHtml }}
        />
      )}

      {entry.links && entry.links.length > 0 && (
        <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1">
          {entry.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className={`font-mono text-[12px] transition-opacity hover:opacity-70 ${linkClass(l.href, l.label)}`}
            >
              {l.label} ↗
            </a>
          ))}
        </div>
      )}
    </motion.li>
  );
}
