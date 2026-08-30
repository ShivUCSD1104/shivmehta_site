import Link from "next/link";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-sm">
      <nav className="mx-auto flex h-14 max-w-content items-center gap-6 px-5">
        <Link
          href="/"
          className="font-mono text-[13px] text-muted transition-colors hover:text-ink"
        >
          home
        </Link>
        <Link
          href="/blog"
          className="font-mono text-[13px] text-muted transition-colors hover:[color:var(--link-blog)]"
        >
          blog
        </Link>
      </nav>
    </header>
  );
}
