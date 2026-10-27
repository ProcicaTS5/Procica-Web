import type { MetadataRoute } from "next";
import { canIndexSite, canonical } from "@/lib/site";

export const dynamic = 'force-static';
export default function robots(): MetadataRoute.Robots {
  return canIndexSite()
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: canonical('/sitemap.xml') }
    : { rules: { userAgent: '*', disallow: '/' } };
}
