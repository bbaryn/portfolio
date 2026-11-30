import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML in out/ for GitHub Pages. Pages serves the repo under /<repo>, so CI sets PAGES_BASE_PATH=/<repo> (empty for <owner>.github.io).
  output: "export",
  basePath: process.env.PAGES_BASE_PATH || undefined,
  // cacheComponents/partialPrefetching removed: they forbid `dynamic = "force-static"`, which static export requires for robots/sitemap.
};

export default nextConfig;
