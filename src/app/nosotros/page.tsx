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
          <div className="section-heading-centered" style={{ marginBottom: 0 }}>
            <p className="eyebrow">TRAYECTORIA</p>
            <h2>
              Nuestra <span>historia.</span>
            </h2>
            <p>Años de experiencia formando personal en el entorno industrial real.</p>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECCIÓN 4: EQUIPO */}
        {/* ========================================================= */}
        <section id="equipo" className="nos-block">
          <div className="section-heading-centered" style={{ marginBottom: 0 }}>
            <p className="eyebrow">CAPITAL HUMANO</p>
            <h2>
              Nuestro <span>equipo.</span>
            </h2>
            <p>
              Instructores certificados y especialistas con sólida experiencia en campo,
              comprometidos con la excelencia técnica y la protección de los trabajadores.
            </p>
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
