import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import "katex/dist/katex.min.css";

import { getAllSlugs, getPost, formatDate } from "@/lib/writing";
import { tagColor } from "@/lib/tagColor";
import { Prose } from "@/components/Prose";
import { SpectraLogo } from "@/components/SpectraLogo";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.summary };
}

const prettyCodeOptions = {
  theme: { light: "github-light", dark: "github-dark" },
  keepBackground: false,
};

export default async function WritingPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-content px-5 pt-16 pb-6">
      <Link
        href="/blog"
        className="font-mono text-[12px] text-faint transition-colors hover:[color:var(--link-blog)]"
      >
        ← blog
      </Link>

      <header className="mt-6 mb-10 border-b border-line pb-6">
        <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-ink">
          {post.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[12px] text-faint">
          <time>{formatDate(post.date)}</time>
          {post.tags?.map((t) => (
            <span key={t} style={{ color: tagColor(t) }} className="text-[12px]">
              {t}
            </span>
          ))}
        </div>
      </header>

      <Prose>
        <MDXRemote
          source={post.content}
          components={{ SpectraLogo }}
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm, remarkMath],
              rehypePlugins: [
                rehypeSlug,
                rehypeKatex,
                [rehypePrettyCode, prettyCodeOptions],
              ],
            },
          }}
        />
      </Prose>
    </article>
  );
}
