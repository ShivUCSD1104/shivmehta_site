import Link from "next/link";
import { MatrixControl } from "./MatrixControl";
import { RandomWalk } from "./RandomWalk";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-sm">
      <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
        <RandomWalk />
      </div>
      <nav className="mx-auto flex h-14 max-w-content items-center justify-between px-5">
        <div className="flex items-center gap-6">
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
        </div>
        <MatrixControl />
      </nav>
    </header>
  );
}
