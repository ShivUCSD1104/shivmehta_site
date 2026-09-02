"use client";

import { useEffect, useState } from "react";
import type { Book } from "@/data/reading";
import {
  embedPreviewUrl,
  isYouTubeUrl,
  linkHostname,
  youtubeEmbedUrl,
} from "@/lib/linkPreview";

interface Props {
  book: Book;
  color: string;
}

export function BookSpine({ book, color }: Props) {
  const [showEmbed, setShowEmbed] = useState(false);
  const [origin, setOrigin] = useState("");
  const hostname = book.url ? linkHostname(book.url) : "";
  const isYouTube = book.url ? isYouTubeUrl(book.url) : false;

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  function openPreview() {
    if (book.url) setShowEmbed(true);
  }

  const youtubeSrc =
    book.url && isYouTube ? youtubeEmbedUrl(book.url, origin || undefined) : null;

  return (
    <div
      className="group/spine relative"
      onMouseEnter={openPreview}
      onFocus={openPreview}
    >
      <a
        href={book.url}
        target="_blank"
        rel="noreferrer"
        className="block"
        title={`${book.title} — ${book.author}`}
      >
        <div
          className="flex h-[92px] w-[24px] items-center justify-center overflow-hidden rounded-t-[4px] border border-b-0 text-[10px] font-medium leading-none transition-transform duration-200 group-hover/spine:-translate-y-1"
          style={{
            color,
            borderColor: color,
            writingMode: "vertical-rl",
          }}
        >
          <span className="max-h-[82px] overflow-hidden whitespace-nowrap">
            {book.title}
          </span>
        </div>
      </a>

      <div className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 hidden w-64 -translate-x-1/2 overflow-hidden rounded border border-line bg-paper shadow-sm group-hover/spine:block group-focus-within/spine:block">
        {showEmbed && book.url && (
          <div className="relative h-44 overflow-hidden border-b border-line bg-paper">
            {isYouTube ? (
              <iframe
                src={youtubeSrc ?? book.url}
                title={`Preview of ${book.title}`}
                className="h-full w-full border-0"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ) : (
              <iframe
                src={embedPreviewUrl(book.url)}
                title={`Preview of ${book.title}`}
                className="pointer-events-none absolute left-0 top-0 h-[560px] w-[780px] origin-top-left scale-[0.33] border-0 bg-white"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            )}
          </div>
        )}

        <div className="px-2.5 py-2 text-[12px] leading-snug">
          <span className="font-medium text-ink">{book.title}</span>
          <span className="text-faint"> — {book.author}</span>
          {hostname && (
            <span className="mt-1 block font-mono text-[10px] text-faint">
              {hostname}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
