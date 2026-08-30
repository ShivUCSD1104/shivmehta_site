# shivmehta.com

Personal site / portfolio. Content-first, timeline-driven, statically exported.

- **Framework:** Next.js (App Router) with `output: 'export'` — fully static.
- **Styling:** Tailwind + CSS variables; warm-paper light theme + dark mode (`next-themes`).
- **Fonts:** Geist Sans (body), Geist Mono (metadata), Tomorrow (display).
- **Writing:** MDX in `content/writing/` via `next-mdx-remote`, with KaTeX math and
  shiki code highlighting.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build & preview the static export

```bash
npm run build      # emits ./out
npm run serve      # serves ./out on http://localhost:3000
```

## Editing content

- **Timeline / hero / skills:** `src/data/timeline.ts`, `src/data/profile.ts`, `src/data/skills.ts`.
- **Writing:** add `content/writing/<slug>.mdx` with frontmatter (`title`, `date`, `summary`, `tags`).

## Deploy (GitHub Pages)

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and deploys `out/`.

1. In the repo: **Settings → Pages → Source = "GitHub Actions"**.
2. Custom domain `shivmehta.com` is set via `public/CNAME`; point DNS at GitHub Pages
   (A/AAAA records or a `CNAME` to `<user>.github.io`).

Deploying to a **project page** (`user.github.io/repo`) instead of a custom domain?
Build with `BASE_PATH=/repo npm run build` and remove `public/CNAME`.
