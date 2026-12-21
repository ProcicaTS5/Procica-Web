import type { MetadataRoute } from "next";
import { canonical, getSiteUrl } from "@/lib/site";

export const dynamic = "force-static";

const publicRoutes = [
  { path: "/", priority: 1 },
  { path: "/capacitaciones/", priority: 0.9 },
  { path: "/escuela/", priority: 0.9 },
  { path: "/nosotros/", priority: 0.8 },
  { path: "/centro-evaluador/", priority: 0.8 },
  { path: "/experiencia/", priority: 0.7 },
  { path: "/contacto/", priority: 0.7 },
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  if (!baseUrl) return [];

  return publicRoutes.map(({ path, priority }) => ({
    url: canonical(path)!,
    priority,
  }));
}
