import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Clock3, GraduationCap, Users } from "lucide-react";
import { getCourse, getCourses } from "@/lib/courses";
import { canonical, canIndexSite } from "@/lib/site";
import { PublicHeader } from "@/components/public-header";

export const dynamicParams = false;
export async function generateStaticParams() {
  return (await getCourses()).map(course => ({ slug: course.slug }));
}

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = await getCourse((await params).slug);
  if (!course) return { title: 'Curso no encontrado', robots: { index: false, follow: false } };
  return {
    title: course.seoTitle || course.title,
    description: course.seoDescription || course.description,
    alternates: { canonical: canonical(`/cursos/${course.slug}/`) },
    robots: { index: canIndexSite() && !course.isDemo, follow: canIndexSite() && !course.isDemo },
    openGraph: { title: course.title, description: course.description, url: canonical(`/cursos/${course.slug}/`), type: 'website', locale: 'es_MX', images: [{ url: course.image, alt: course.imageAlt }] },
    twitter: { card: 'summary_large_image', title: course.title, description: course.description, images: [course.image] },
  };
}

export default async function CoursePage({ params }: Props) {
  const course = await getCourse((await params).slug);
  if (!course) notFound();
  const related = (await getCourses()).filter(c => c.slug !== course.slug && c.category === course.category).slice(0, 3);
  const whatsapp = `https://wa.me/522227091535?text=${encodeURIComponent(`Hola, me gustaría recibir información sobre el curso: ${course.title}.`)}`;
  const url = canonical(`/cursos/${course.slug}/`);
  const jsonLd = !course.isDemo && canIndexSite() ? { '@context': 'https://schema.org', '@type': 'Course', name: course.title, description: course.description, url, image: course.image, provider: { '@type': 'Organization', name: 'PROCICATS5', url: canonical('/') } } : null;
  return <><PublicHeader/><main>{jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}/>}<section className="course-hero"><div className="container"><div className="breadcrumbs"><Link href="/">Inicio</Link><span>/</span><Link href="/cursos/">Cursos</Link><span>/</span><span>{course.title}</span></div><p className="eyebrow">{course.category}</p><h1>{course.title}</h1><p className="course-intro">{course.description}</p><div className="course-facts"><span><Clock3 size={18}/>{course.duration}</span><span><GraduationCap size={18}/>{course.modality}</span></div></div></section><div className="container course-detail-grid"><article>{course.isDemo && <p className="demo-notice">Curso de ejemplo. Temario, duración, modalidad y constancia por confirmar. Fotografía ilustrativa.</p>}<div className="course-cover" role="img" aria-label={course.imageAlt} style={{backgroundImage: `url("${course.image}")`}}/><section className="course-detail-block"><p className="eyebrow">PERSONAS QUE QUIEREN AVANZAR</p><h2>¿A quién está dirigido?</h2><p>{course.audience}</p></section><section className="course-detail-block"><h2>¿Qué aprenderás?</h2><ul>{course.objectives.map((item, i) => <li key={i}>{item}</li>)}</ul></section><section className="course-detail-block"><h2>Temario del curso</h2><ol className="syllabus-list">{course.syllabus.map((item, i) => <li key={i}><span>{String(i + 1).padStart(2, '0')}</span>{item}</li>)}</ol></section><section className="course-detail-block"><h2>Requisitos</h2><ul>{course.requirements.map((item, i) => <li key={i}>{item}</li>)}</ul></section><section className="course-detail-block"><h2>Constancia y evaluación</h2><p>{course.certificate}</p></section></article><aside className="course-inquiry"><p className="eyebrow">DA EL SIGUIENTE PASO</p><h2>Prepárate para<br/>hacerlo mejor.</h2><p>Pregunta por disponibilidad, modalidad y una propuesta para tu equipo.</p><a className="button" href={whatsapp} target="_blank" rel="noreferrer">Consultar este curso <ArrowUpRight size={18}/></a><a className="text-link" href={`mailto:julio.tapia@procicats5.com.mx?subject=${encodeURIComponent(`Información: ${course.title}`)}`}>Prefiero escribir por correo <ArrowUpRight size={16}/></a><div className="inquiry-note"><Users size={20}/><span>¿Buscas capacitación para una empresa? Cuéntanos las necesidades de tu equipo.</span></div></aside></div>{related.length > 0 && <section className="container related-courses"><p className="eyebrow">SIGUE EXPLORANDO</p><h2>También puede interesarte</h2>{related.map(item => <Link key={item.id} href={`/cursos/${item.slug}/`}>{item.title}<ArrowUpRight size={20}/></Link>)}</section>}</main><footer className="simple-footer container"><Link href="/cursos/">← Volver al catálogo</Link><span>PROCICATS5 · Capacitación industrial</span></footer></>;
}
