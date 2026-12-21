import type { MetadataRoute } from "next";
import { canonical, getSiteUrl } from "@/lib/site";

export const dynamic = "force-static";

const publicRoutes = [
  { path: "/", priority: 1 },
  { path: "/capacitaciones/", priority: 0.95 },
  { path: "/escuela/", priority: 0.9 },
  { path: "/contacto/", priority: 0.9 },
  { path: "/nosotros/", priority: 0.8 },
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  if (!baseUrl) return [];

  return publicRoutes.map(({ path, priority }) => ({
    url: canonical(path)!,
    priority,
  }));
}
