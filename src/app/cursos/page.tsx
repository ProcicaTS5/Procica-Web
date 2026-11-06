import type { Metadata } from "next";
import Link from "next/link";
import { Building2, User, Check, ArrowRight } from "lucide-react";
import { CourseCatalog } from "@/components/course-catalog";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getCourses } from "@/lib/courses";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Capacitaciones | PROCICATS5",
  description:
    "Catálogo completo de cursos de seguridad industrial, formación técnica y normatividad, y paquetes para empresas y personas.",
  alternates: { canonical: canonical("/cursos/") },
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
  return (
    <>
      <SiteHeader />
      <main className="container section">
        <div className="breadcrumbs">
          <Link href="/">Inicio</Link>
          <span>/</span>
          <span>Capacitaciones</span>
        </div>
        <div className="section-heading">
          <div>
            <p className="eyebrow">EL SIGUIENTE PASO EN TU PREPARACIÓN</p>
            <h1 className="catalog-title">
              Encuentra tu próxima
              <br />
              <span>capacitación.</span>
            </h1>
          </div>
          <p>Filtra por área o busca el curso que necesita tu equipo.</p>
        </div>
        {courses.some((c) => c.isDemo) && (
          <p className="demo-notice">
            Propuesta de diseño: los cursos identificados como ejemplo contienen información
            ilustrativa.
          </p>
        )}
        <CourseCatalog courses={courses} />

        {/* Paquetes */}
        <section className="nos-block" id="paquetes">
          <div className="section-heading-centered">
            <p className="eyebrow">PAQUETES</p>
            <h2>
              Opciones para <span>empresas y personas.</span>
            </h2>
            <p>Combina cursos y obtén una propuesta a la medida.</p>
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
      </main>
      <SiteFooter />
    </>
  );
}
