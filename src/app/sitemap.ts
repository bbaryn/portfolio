import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static"; // required by output: "export"

export default function sitemap(): MetadataRoute.Sitemap {
  // one page; lastModified is the build date, and every content change ships as a new build
  return [{ url: `${siteUrl}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
