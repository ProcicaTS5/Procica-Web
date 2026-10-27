import { cache } from "react";
import { demoCourses } from "@/data/demo-courses";
import type { Course } from "./course-types";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const query = `*[_type == "course" && active == true && !(_id in path("drafts.**"))] | order(title asc) {
  "id": _id, "slug": slug.current, title, "category": category->title, description, duration, modality,
  "image": image.asset->url, "imageAlt": image.alt, audience, objectives, syllabus, requirements,
  certificate, featured, isDemo, seoTitle, seoDescription, "updatedAt": _updatedAt
}`;

export function validateCourses(value: unknown): Course[] {
  if (!Array.isArray(value)) throw new Error("Sanity no devolvió un catálogo válido.");
  const slugs = new Set<string>();
  return value.map((item: unknown) => {
    if (!item || typeof item !== "object") throw new Error("Curso inválido en Sanity.");
    const course = item as Record<string, unknown>;
    for (const field of ['id', 'slug', 'title', 'category', 'description', 'duration', 'modality', 'image', 'imageAlt', 'audience', 'certificate']) {
      if (typeof course[field] !== 'string' || !(course[field] as string).trim()) throw new Error(`Falta ${field} en un curso publicado.`);
    }
    const slug = course.slug as string;
    if (!slugPattern.test(slug) || slugs.has(slug)) throw new Error(`URL de curso inválida o duplicada: ${slug}`);
    slugs.add(slug);
    for (const field of ['objectives', 'syllabus', 'requirements']) {
      if (!Array.isArray(course[field]) || !(course[field] as unknown[]).length || !(course[field] as unknown[]).every(v => typeof v === 'string' && v.trim())) throw new Error(`El campo ${field} requiere una lista de textos.`);
    }
    const image = new URL(course.image as string);
    if (image.protocol !== 'https:') throw new Error(`Imagen insegura en ${slug}.`);
    if (typeof course.isDemo !== 'boolean' || typeof course.featured !== 'boolean') throw new Error(`Revisar los indicadores de publicación de ${slug}.`);
    return course as unknown as Course;
  });
}

export const getCourses = cache(async (): Promise<Course[]> => {
  const source = process.env.CONTENT_SOURCE || 'demo';
  if (source === 'demo') return validateCourses(demoCourses);
  if (source !== 'sanity') throw new Error("CONTENT_SOURCE debe ser demo o sanity.");
  const project = process.env.SANITY_PROJECT_ID;
  const dataset = process.env.SANITY_DATASET;
  if (!project || !/^[a-z0-9]+$/.test(project) || !dataset || !/^[a-z0-9_-]+$/.test(dataset)) throw new Error("Configura SANITY_PROJECT_ID y SANITY_DATASET antes de usar Sanity.");
  // Origin API, published perspective, no browser token or client-side CMS fetch.
  const url = new URL(`https://${project}.api.sanity.io/v2025-02-19/data/query/${dataset}`);
  url.searchParams.set('query', query);
  url.searchParams.set('perspective', 'published');
  const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`No se pudo consultar Sanity (${response.status}). Se cancela el build para conservar la versión anterior.`);
  const payload = await response.json();
  return validateCourses(payload.result);
});

export async function getCourse(slug: string) {
  return (await getCourses()).find(course => course.slug === slug);
}
