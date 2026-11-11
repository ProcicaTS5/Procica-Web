import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { InteractiveBrandMark } from "@/components/interactive-brand-mark";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nosotros | PROCICATS5",
  description:
    "Conoce a PROCICATS5: quiénes somos, consultoría en capacitación industrial, nuestro escudo, historia y equipo especializado con registro ante la STPS.",
  alternates: { canonical: canonical("/nosotros") },
};

// 1. Hitos de la historia institucional
const HISTORY = [
  {
    year: "Inicios",
    title: "Nace PROCICATS5",
    text: "Un equipo de instructores con amplia experiencia en planta decide profesionalizar la consultoría y capacitación en seguridad industrial.",
  },
  {
    year: "Crecimiento",
    title: "Alianza con el Sector Automotriz e Industrial",
    text: "Iniciamos la formación continua de personal técnico para armadoras, proveedores Tier 1 y plantas de manufactura en la región centro del país.",
  },
  {
    year: "Consolidación",
    title: "+110 Cursos con Registro Oficial STPS",
    text: "Registramos un robusto catálogo de más de 110 programas formativos ante la Secretaría del Trabajo, abarcando seguridad, técnica y normatividad.",
  },
  {
    year: "Actualidad",
    title: "Escuela Técnica y Centro Evaluador",
    text: "Evolucionamos con instalaciones propias para capacitación práctica inmersiva y evaluación de competencias laborales certificadas.",
  },
];

// 4. Estructura del equipo de instructores y consultores
const TEAM_ROLES = [
  {
    badge: "Consultoría & Dirección",
    role: "Instructores en Seguridad Industrial",
    desc: "Especialistas con más de una década en planta liderando brigadas de emergencia, comisiones de seguridad e higiene y auditorías de procesos de alto riesgo.",
    tags: ["Manejo Seguro de Maquinaria", "Espacios Confinados", "Trabajo en Alturas"],
  },
  {
    badge: "Normatividad & Cumplimiento",
    role: "Consultores en Normas STPS, ASEA y SEMARNAT",
    desc: "Asesores técnicos dedicados a diagnosticar, implementar y actualizar el marco regulatorio laboral y ambiental de las empresas ante auditorías oficiales.",
    tags: ["NOM-STPS", "Emisión DC-3", "Acreditación Oficial"],
  },
  {
    badge: "Formación Técnica",
    role: "Instructores Técnicos de Operación",
    desc: "Capacitadores prácticos en soldadura especializada, mantenimiento industrial, sistemas eléctricos, uso de extintores y respuesta rápida a emergencias.",
    tags: ["Mantenimiento", "Electricidad", "Combate de Incendios"],
  },
  {
    badge: "Evaluación de Competencias",
    role: "Evaluadores y Formadores Humanos",
    desc: "Facilitadores enfocados en dinámicas de reflexión, comunicación efectiva en planta y evaluación de estándares de competencia técnica y humana.",
    tags: ["Dinámicas de Reflexión", "Cultura de Prevención", "Trabajo en Equipo"],
  },
];

export default function NosotrosPage() {
  return (
    <>
      <SiteHeader />
      <main className="container section nosotros-main">
        {/* Breadcrumbs */}
        <div className="breadcrumbs">
          <Link href="/">Inicio</Link>
          <span>/</span>
          <span>Nosotros</span>
        </div>

        {/* ========================================================= */}
        {/* SECCIÓN 1: QUIÉNES SOMOS */}
        {/* ========================================================= */}
        <section id="quienes-somos" className="nosotros-hero">
          <div className="nosotros-sign-column">
            <div className="nosotros-safety-sign">
              {/* Remaches metálicos en las 4 esquinas */}
              <div className="sign-rivet sign-rivet-tl" aria-hidden="true" />
              <div className="sign-rivet sign-rivet-tr" aria-hidden="true" />
              <div className="sign-rivet sign-rivet-bl" aria-hidden="true" />
              <div className="sign-rivet sign-rivet-br" aria-hidden="true" />

              {/* Cabecera técnica de señalización */}
              <div className="sign-header-bar">
                <div className="sign-hazard-stripes" aria-hidden="true" />
                <div className="sign-header-content">
                  <span className="sign-header-icon" aria-hidden="true">⚠</span>
                  <span className="sign-header-tag">NORMA NOM-STPS // INFORMACIÓN INSTITUCIONAL</span>
                </div>
                <div className="sign-hazard-stripes" aria-hidden="true" />
              </div>

              {/* Contenido */}
              <div className="sign-body">
                <h1 className="nosotros-title">
                  ¿Quiénes <span>somos?</span>
                </h1>
                <p className="nosotros-lead-text">
                  Somos una empresa dedicada a brindar servicios integrales de capacitación
                  industrial, diseñados para elevar la productividad, la seguridad y la
                  competitividad de tu organización. Contamos con un equipo de instructores
                  certificados y amplia experiencia en diferentes ramas industriales, lo que nos
                  permite ofrecer soluciones a la medida de las necesidades de tu empresa.
                </p>
              </div>
            </div>

            {/* Tubo de soporte estructural que nace de la línea divisoria */}
            <div className="sign-pole-assembly" aria-hidden="true">
              <div className="sign-pole-bracket" />
              <div className="sign-pole-tube" />
            </div>
          </div>

          <div className="nosotros-hero-photo-wrapper">
            <div className="nosotros-hero-photo-frame">
              <img
                src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=85"
                alt="Capacitación y formación técnica en planta industrial PROCICATS5"
                className="nosotros-hero-photo"
              />
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECCIÓN 2: ESCUDO */}
        {/* ========================================================= */}
        <section id="escudo" className="nos-block">
          <div className="section-heading-centered">
            <h2>
              El significado de <span>nuestro escudo.</span>
            </h2>
          </div>

          <InteractiveBrandMark />
        </section>

        {/* ========================================================= */}
        {/* SECCIÓN 3: HISTORIA */}
        {/* ========================================================= */}
        <section id="historia" className="nos-block">
          <div className="section-heading-centered">
            <p className="eyebrow">TRAYECTORIA</p>
            <h2>
              Nuestra <span>historia.</span>
            </h2>
            <p>Años de experiencia formando personal en el entorno industrial real.</p>
          </div>

          <ol className="timeline">
            {HISTORY.map((h) => (
              <li key={h.title}>
                <span className="timeline-year">{h.year}</span>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ========================================================= */}
        {/* SECCIÓN 4: EQUIPO */}
        {/* ========================================================= */}
        <section id="equipo" className="nos-block">
          <div className="section-heading-centered">
            <p className="eyebrow">CAPITAL HUMANO</p>
            <h2>
              Nuestro <span>equipo.</span>
            </h2>
            <p>
              Instructores certificados y especialistas con sólida experiencia en campo,
              comprometidos con la excelencia técnica y la protección de los trabajadores.
            </p>
          </div>

          <div className="about-team-grid">
            {TEAM_ROLES.map(({ badge, role, desc, tags }) => (
              <div key={role} className="about-team-card">
                <span className="about-team-badge">{badge}</span>
                <h3>{role}</h3>
                <span className="about-team-role">Instructores Certificados</span>
                <p className="about-team-desc">{desc}</p>
                <div className="about-team-tags">
                  {tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bloque CTA final */}
        <div className="home-cta" style={{ marginTop: "60px" }}>
          <div>
            <p className="eyebrow">PLAN DE CAPACITACIÓN</p>
            <h2>
              Diseñamos la solución exacta
              <br />
              <span>para tu empresa.</span>
            </h2>
            <div className="check-list">
              <span>
                <CheckCircle2 size={16} /> Diagnóstico de necesidades y matriz de riesgos sin costo
              </span>
              <span>
                <CheckCircle2 size={16} /> Cursos con validez y registro STPS (DC-3)
              </span>
            </div>
          </div>
          <Link className="button" href="/contacto">
            Cotizar Capacitación <ArrowRight size={18} />
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
