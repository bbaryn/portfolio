import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML in out/ for GitHub Pages. A project repo is served under /<repo>, so then CI would set PAGES_BASE_PATH=/<repo>;
  // on the custom domain bbaryn.dev the base path is empty.
  output: "export",
  basePath: process.env.PAGES_BASE_PATH || undefined,
  // cacheComponents/partialPrefetching removed: they forbid `dynamic = "force-static"`, which static export requires for robots/sitemap.
};

export default nextConfig;
