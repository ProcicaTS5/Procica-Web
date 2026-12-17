import type { Metadata } from "next";
import Link from "next/link";
import { Building2, User, Check, ArrowRight, ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { CourseCatalog } from "@/components/course-catalog";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getCourses } from "@/lib/courses";
import { canonical } from "@/lib/site";
import { contact } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Capacitaciones y Cursos Normativos STPS (DC-3) | PROCICATS5",
  description:
    "Cursos de capacitación y cursos normativos STPS en Puebla con constancia DC-3: trabajos en altura, EPP, corte y soldadura, electricidad, espacios confinados, ergonomía, primeros auxilios, brigadas e incendios.",
  keywords: [
    "cursos STPS DC-3",
    "capacitación seguridad industrial Puebla",
    "NOM-009-STPS-2011 trabajos en altura",
    "NOM-017-STPS-2024 equipo de protección personal",
    "NOM-027-STPS-2008 corte y soldadura",
    "NOM-029-STPS-2011 trabajos con electricidad",
    "NOM-033-STPS-2015 espacios confinados",
    "NOM-036-1-STPS-2018 riesgo ergonómico manejo de cargas",
    "curso primeros auxilios empresas",
    "formación de brigadas protección civil",
    "brigadas multifuncionales emergencias",
    "manejo de extintores",
    "prevención y combate de incendios",
    "PROCICATS5",
    "cursos de capacitación Puebla",
    "cursos normativos Puebla",
    "DC-3 Puebla",
  ],
  alternates: { canonical: canonical("/cursos/") },
  openGraph: {
    title: "Cursos de Capacitación y Normativos STPS en Puebla | PROCICATS5",
    description:
      "Capacitación industrial en Puebla para empresas y profesionales: cursos STPS, constancia DC-3 y formación de brigadas.",
    url: canonical("/cursos/"),
    type: "website",
    locale: "es_MX",
  },
};

// Paquetes de ejemplo: ajustar contenido y condiciones con la empresa.
const packages = [
  {
    type: "Empresas",
    icon: Building2,
    name: "Paquete Seguridad Integral",
    desc: "Programa anual para cumplir con la capacitación obligatoria de tu planta.",
    items: ["Diagnóstico de necesidades (DNC)", "Cursos NOM-STPS a elegir", "Constancias DC-3 por participante", "Impartición en tus instalaciones"],
    featured: true,
  },
  {
    type: "Empresas",
    icon: Building2,
    name: "Paquete Brigadas",
    desc: "Formación completa para brigadas internas de emergencia.",
    items: ["Combate de incendios", "Primeros auxilios", "Evacuación y búsqueda", "Simulacro guiado"],
    featured: false,
  },
  {
    type: "Personas",
    icon: User,
    name: "Paquete Individual",
    desc: "Para técnicos y profesionales que buscan certificar sus habilidades.",
    items: ["Inscripción a grupos abiertos", "Material de apoyo", "Constancia con valor curricular", "Horarios flexibles"],
    featured: false,
  },
];

export default async function CoursesPage() {
  const courses = await getCourses();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Cursos y Capacitaciones Relevantes y Normativas PROCICATS5",
    itemListElement: courses.map((course, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Course",
        name: course.title,
        description: course.description,
        ...(course.normCode ? { courseCode: course.normCode } : {}),
        provider: {
          "@type": "Organization",
          name: "PROCICATS5",
          url: canonical("/"),
        },
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "Presencial",
          courseWorkload: course.duration,
        },
      },
    })),
  };

  return (
    <>
      <SiteHeader />
      <main className="container section">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <div className="breadcrumbs">
          <Link href="/">Inicio</Link>
          <span>/</span>
          <span>Capacitaciones</span>
        </div>

        {/* Hero Section con atmósfera industrial */}
        <section className="page-hero-banner">
          <div className="page-hero-atmosphere" aria-hidden="true" />
          <div className="page-hero-content">
            <p className="eyebrow light">
              <span /> EL SIGUIENTE PASO EN TU PREPARACIÓN
            </p>
            <h1 className="page-hero-title">
              Encuentra tu próxima
              <br />
              <span>capacitación.</span>
            </h1>
            <p className="page-hero-lead">
              Explora nuestro catálogo de más de 110 programas formativos con validez oficial ante la STPS.
              Filtra por área técnica, modalidad o busca el curso que tu equipo necesita.
            </p>
          </div>
        </section>

        {courses.some((c) => c.isDemo) && (
          <p className="demo-notice">
            Propuesta de diseño: los cursos identificados como ejemplo contienen información
            ilustrativa.
          </p>
        )}

        <CourseCatalog courses={courses} />

        {/* Paquetes */}
        <section className="nos-block" id="paquetes" style={{ marginTop: "80px" }}>
          <div className="section-heading-centered">
            <p className="eyebrow">PAQUETES EMPRESARIALES</p>
            <h2>
              Opciones para <span>empresas y personas.</span>
            </h2>
            <p>Combina cursos y obtén una propuesta a la medida de tu matriz de riesgos.</p>
          </div>

          <div className="packages-grid">
            {packages.map(({ type, icon: Icon, name, desc, items, featured }) => (
              <article key={name} className={featured ? "package-card is-featured" : "package-card"}>
                <span className="package-type">
                  <Icon size={14} /> {type}
                </span>
                <h3>{name}</h3>
                <p>{desc}</p>
                <ul>
                  {items.map((i) => (
                    <li key={i}>
                      <Check size={14} /> {i}
                    </li>
                  ))}
                </ul>
                <Link className={featured ? "button button-small" : "button button-small button-ghost"} href="/contacto">
                  Cotizar paquete <ArrowRight size={16} />
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* CTA Contacto Estilo Home */}
        <section className="home-cta-band" style={{ borderRadius: "12px", overflow: "hidden", marginTop: "80px" }}>
          <div className="section container home-cta">
            <div className="home-cta-copy">
              <p className="eyebrow">¿NO ENCUENTRAS EL CURSO EXACTO?</p>
              <h2>
                Diseñamos temarios
                <br />
                <span>a la medida de tu planta.</span>
              </h2>
              <p className="home-cta-lead">
                Estructuramos programas especializados según tu maquinaria, procesos químicos o normativas de sector.
              </p>
            </div>
            <div className="home-cta-panel">
              <Link className="button" href="/contacto">
                <Sparkles size={18} /> Solicitar temario personalizado <ArrowUpRight size={18} />
              </Link>
              <div className="home-cta-contact-list" role="group" aria-label="Información de contacto">
                <a href={`mailto:${contact.email}`}>
                  <span className="home-cta-sign home-cta-sign--email"><Mail aria-hidden="true" /></span>
                  <span><small>CORREO ELECTRÓNICO</small>{contact.email}</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
