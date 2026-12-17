import type { MetadataRoute } from "next";
import { canonical } from "@/lib/site";

export const dynamic = 'force-static';
export default function robots(): MetadataRoute.Robots {
  const sitemapUrl = canonical("/sitemap.xml");
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(sitemapUrl ? { sitemap: sitemapUrl } : {}),
  };
}
