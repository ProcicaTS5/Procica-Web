import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { NosotrosEscudoSection } from "@/components/nosotros-escudo-section";
import { NosotrosDivider } from "@/components/nosotros-divider";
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
      <main className="nosotros-page">
        {/* ========================================================= */}
        {/* SECCIÓN 1: QUIÉNES SOMOS (Fondo Blanco estilo HOME) */}
        {/* ========================================================= */}
        <section id="quienes-somos" className="nosotros-section nosotros-section--hero">
          <div className="nosotros-container">
            {/* Breadcrumbs dentro de la sección blanca */}
            <div className="breadcrumbs" style={{ paddingTop: "24px", paddingBottom: "16px" }}>
              <Link href="/">Inicio</Link>
              <span>/</span>
              <span>Nosotros</span>
            </div>

            <div className="nosotros-hero">
              <div className="nosotros-hero-content">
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
          </div>

          {/* Divisor industrial tecnológico (50/50) entre Quiénes Somos y Escudo */}
          <NosotrosDivider />
        </section>

        {/* ========================================================= */}
        {/* SECCIÓN 2: ESCUDO (Fondo oscuro con iluminación en borde inferior según color activo) */}
        {/* ========================================================= */}
        <NosotrosEscudoSection />

        {/* ========================================================= */}
        {/* SECCIÓN 3: HISTORIA */}
        {/* ========================================================= */}
        <section id="historia" className="nosotros-section nosotros-section--history">
          <div className="nosotros-container">
            <div className="section-heading-centered" style={{ marginBottom: 0 }}>
              <h2>
                Nuestra <span>historia.</span>
              </h2>
              <p>Años de experiencia formando personal en el entorno industrial real.</p>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECCIÓN 4: EQUIPO */}
        {/* ========================================================= */}
        <section id="equipo" className="nosotros-section nosotros-section--team">
          <div className="nosotros-container">
            <div className="section-heading-centered" style={{ marginBottom: 0 }}>
              <h2>
                Nuestro <span>equipo.</span>
              </h2>
              <p>
                Instructores certificados y especialistas con sólida experiencia en campo,
                comprometidos con la excelencia técnica y la protección de los trabajadores.
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* SECCIÓN 5: CTA FINAL */}
        {/* ========================================================= */}
        <section className="nosotros-section nosotros-section--cta">
          <div className="nosotros-container">
            <div className="home-cta">
              <div>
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
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
