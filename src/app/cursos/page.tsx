import type { Metadata } from "next";
import Link from "next/link";
import { CourseCatalog } from "@/components/course-catalog";
import { PublicHeader } from "@/components/public-header";
import { getCourses } from "@/lib/courses";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: 'Cursos de capacitación industrial',
  description: 'Explora cursos de seguridad industrial, formación técnica y normatividad. Consulta temarios y solicita información a PROCICATS5.',
  alternates: { canonical: canonical('/cursos/') },
};

export default async function CoursesPage() {
  const courses = await getCourses();
  return <><PublicHeader/><main className="container section"><div className="breadcrumbs"><Link href="/">Inicio</Link><span>/</span><span>Cursos</span></div><div className="section-heading"><div><p className="eyebrow">EL SIGUIENTE PASO EN TU PREPARACIÓN</p><h1 className="catalog-title">Encuentra tu próxima<br/><span>capacitación.</span></h1></div><p>Conoce la oferta de cursos y encuentra la formación que necesita tu equipo.</p></div>{courses.some(c => c.isDemo) && <p className="demo-notice">Propuesta de diseño: los cursos identificados como ejemplo contienen información ilustrativa.</p>}<CourseCatalog courses={courses}/></main><footer className="simple-footer container">PROCICATS5 · <Link href="/#contacto">Solicitar información</Link></footer></>;
}
