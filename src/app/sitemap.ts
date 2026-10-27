import type { MetadataRoute } from "next";
import { getCourses } from "@/lib/courses";
import { canonical, canIndexSite } from "@/lib/site";

export const dynamic = 'force-static';
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!canIndexSite()) return [];
  return [
    { url: canonical('/')! },
    { url: canonical('/cursos/')! },
    ...(await getCourses()).filter(course => !course.isDemo).map(course => ({ url: canonical(`/cursos/${course.slug}/`)! , ...(course.updatedAt ? { lastModified: course.updatedAt } : {}) })),
  ];
}
