import type { NextConfig } from "next";

// Deploying to a custom domain (shivmehta.com) at the site root, so basePath is empty.
// If ever deployed to a project page (user.github.io/repo), set BASE_PATH=/repo at build time.
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: basePath || undefined,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // Pin the workspace root so a stray package-lock.json in $HOME isn't picked up.
  turbopack: { root: __dirname },
};

export default nextConfig;
