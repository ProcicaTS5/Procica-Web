import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldAlert,
  Wrench,
  FileCheck2,
  HeartHandshake,
  Award,
  TrendingUp,
  Clock,
  Layers,
  Sparkles,
  BadgeCheck,
} from "lucide-react";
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

// 1. Servicios extraídos del catálogo oficial de PROCICA TS5
const SERVICES = [
  {
    icon: ShieldAlert,
    title: "Capacitación en Seguridad Industrial",
    desc: "Cursos especializados en manejo seguro de maquinaria, uso riguroso de equipo de protección personal (EPP), prevención proactiva de accidentes y protocolos de respuesta ante emergencias en planta.",
  },
  {
    icon: Wrench,
    title: "Formación Técnica Especializada",
    desc: "Programas dirigidos a operadores, técnicos y supervisores en áreas como mantenimiento industrial, soldadura, electricidad, operación de extintores y combate de incendios.",
  },
  {
    icon: FileCheck2,
    title: "Talleres y Seminarios de Normatividad",
    desc: "Actualización continua sobre normativas nacionales aplicables a la industria, incluyendo las normas NOM-STPS, ASEA, SCT, SEMARNAT y regulaciones ambientales y de seguridad.",
  },
  {
    icon: HeartHandshake,
    title: "Dinámicas de Reflexión",
    desc: "Actividades vivenciales diseñadas para que el colaborador reflexione en su propia seguridad, fortaleciendo el trabajo en equipo, la autoprotección y la cultura laboral preventiva.",
  },
];

// 2. Ventajas competitivas de capacitarse con PROCICA TS5
const ADVANTAGES = [
  {
    icon: Layers,
    title: "Diseño de programas personalizados",
    text: "Estructuramos cada plan de capacitación de acuerdo con las operaciones particulares y la matriz de riesgos de tu empresa.",
  },
  {
    icon: Clock,
    title: "Modalidades flexibles",
    text: "Cursos impartidos directamente en tus instalaciones (en planta), en línea o bajo esquemas mixtos adaptados a tus turnos.",
  },
  {
    icon: Sparkles,
    title: "Material didáctico actualizado",
    text: "Contenidos prácticos y material gráfico adaptado a los estándares de la industria moderna y los tecnicismos de tu sector.",
  },
  {
    icon: Award,
    title: "Constancias y certificados oficiales STPS",
    text: "Emisión de constancias de competencias laborales DC-3 con validez oficial ante la Secretaría del Trabajo y Previsión Social.",
  },
  {
    icon: TrendingUp,
    title: "Mejora en indicadores clave",
    text: "Resultados tangibles: reducción de accidentes, cumplimiento normativo en auditorías y profesionalización técnica del personal.",
  },
];

// 3. Hitos de la historia institucional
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
      <main className="container section">
        {/* Breadcrumbs */}
        <div className="breadcrumbs">
          <Link href="/">Inicio</Link>
          <span>/</span>
          <span>Nosotros</span>
        </div>

        {/* ========================================================= */}
        {/* SECCIÓN 1: QUIÉNES SOMOS */}
        {/* ========================================================= */}
        <section id="quienes-somos" className="nos-block" style={{ borderTop: "none", paddingTop: 0 }}>
          <div className="section-heading-centered">
            <h1 className="catalog-title">
              ¿Quiénes <span>somos?</span>
            </h1>
            <p style={{ maxWidth: "780px", margin: "16px auto 0", fontSize: "16px", lineHeight: "1.75" }}>
              Somos una empresa dedicada a brindar servicios integrales de capacitación
              industrial, diseñados para elevar la productividad, la seguridad y la
              competitividad de tu organización. Contamos con un equipo de instructores
              certificados y amplia experiencia en diferentes ramas industriales, lo que nos
              permite ofrecer soluciones a la medida de las necesidades de tu empresa.
            </p>
          </div>

          {/* Tarjeta de Manifiesto Estratégico y Respaldo STPS (del PDF) */}
          <div className="about-manifesto-card">
            <div>
              <span className="about-manifesto-badge">
                <BadgeCheck size={16} /> Filosofía PROCICATS5
              </span>
              <p className="about-manifesto-quote">
                “Entendemos que la capacitación es una <strong>inversión estratégica y NO un gasto innecesario</strong>.
                Nos comprometemos a ofrecerte un servicio profesional, puntual y alineado a los
                retos de la industria actual, asegurando que tus colaboradores cuenten con las
                herramientas necesarias para desempeñar sus labores de manera eficiente y segura.”
              </p>
            </div>

            <div className="about-manifesto-stps">
              <div className="stps-number">
                110<span>+</span>
              </div>
              <span className="stps-label">Cursos Registrados</span>
              <span className="stps-caption">Ante la Secretaría del Trabajo (STPS)</span>
            </div>
          </div>

          {/* Servicios Integrales (de la pág. 2 del PDF) */}
          <div style={{ marginTop: "40px" }}>
            <div className="section-heading-centered">
              <p className="eyebrow">NUESTRA OFERTA DE VALOR</p>
              <h2>
                Nuestros <span>servicios.</span>
              </h2>
              <p>Soluciones técnicas y formativas con aplicación real en planta.</p>
            </div>

            <div className="about-services-grid">
              {SERVICES.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="about-service-card">
                  <div className="about-service-icon">
                    <Icon size={24} />
                  </div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Ventajas de Capacitarte con Nosotros (de la pág. 2 del PDF) */}
          <div className="about-advantages-wrapper">
            <div className="about-advantages-header">
              <p className="eyebrow">DIFERENCIAL PROCICATS5</p>
              <h3>Ventajas de capacitarte con nosotros</h3>
            </div>

            <div className="about-advantages-grid">
              {ADVANTAGES.map(({ icon: Icon, title, text }) => (
                <div key={title} className="about-advantage-item">
                  <Icon size={20} />
                  <div>
                    <strong>{title}</strong>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECCIÓN 2: ESCUDO */}
        {/* ========================================================= */}
        <section id="escudo" className="nos-block">
          <div className="section-heading-centered">
            <p className="eyebrow">MISIÓN · VISIÓN · VALORES</p>
            <h2>
              El significado de <span>nuestro escudo.</span>
            </h2>
            <p>Haz clic en cada color del escudo para conocer el pilar institucional que representa.</p>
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
