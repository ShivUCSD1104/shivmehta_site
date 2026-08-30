import type { Metadata } from "next";
import Link from "next/link";
import { getAllPostMeta, formatDate } from "@/lib/writing";
import { tagColor } from "@/lib/tagColor";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on machine learning, quantitative research, and mathematics.",
};

export default function BlogIndex() {
  const posts = getAllPostMeta();

  return (
    <div className="mx-auto max-w-content px-5 pt-16 pb-6">
      <header className="mb-10">
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink">
          Blog
        </h1>
        <p className="mt-3 text-[16px] text-muted">
          Notes on machine learning, quantitative research, and the mathematics underneath.
        </p>
      </header>

      {posts.length === 0 ? (
        <p className="font-mono text-[13px] text-faint">
          No posts yet, check back soon.
        </p>
      ) : (
        <ul className="divide-y divide-line border-y border-line">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block py-5 transition-colors"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-[17px] font-semibold text-ink transition-colors group-hover:[color:var(--link-blog)]">
                    {post.title}
                  </h2>
                  <time className="shrink-0 font-mono text-[12px] text-faint">
                    {formatDate(post.date)}
                  </time>
                </div>
                {post.summary && (
                  <p className="mt-1.5 font-serif text-[15px] leading-relaxed text-muted">
                    {post.summary}
                  </p>
                )}
                {post.tags && post.tags.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px]">
                    {post.tags.map((t) => (
                      <span key={t} style={{ color: tagColor(t) }}>
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
