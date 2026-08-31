import Link from "next/link";
import { MatrixControl } from "./MatrixControl";
import { NavWalk } from "./NavWalk";

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-sm">
      <NavWalk />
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
