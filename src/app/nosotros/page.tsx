import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Building2, CheckCircle2, Factory, ShieldCheck, UsersRound } from "lucide-react";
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

const nosotrosHeroPhotos = [
  { src: "/images/nosotros/practica-control-incendios.jpg", alt: "Instructor guía una práctica de control de incendios con extintor" },
  { src: "/images/nosotros/capacitacion-seguridad-industrial.jpg", alt: "Instructor imparte capacitación de seguridad en instalaciones industriales" },
  { src: "/images/nosotros/sesion-formativa.jpg", alt: "Participantes con equipo de protección durante una sesión formativa" },
  { src: "/images/nosotros/practica-con-maquinaria.jpg", alt: "Grupo recibe instrucción junto a maquinaria industrial" },
  { src: "/images/nosotros/simulacro-atencion-prehospitalaria.jpg", alt: "Participantes realizan un ejercicio de atención prehospitalaria al aire libre" },
  { src: "/images/nosotros/trabajo-en-alturas.jpg", alt: "Instructor y participantes practican trabajo seguro en alturas" },
];

export default function NosotrosPage() {
  return (
    <>
      <SiteHeader />
      <main className="nosotros-page">
        <section id="quienes-somos" className="nosotros-section nosotros-section--hero">
          <div className="nosotros-container">
            <div className="breadcrumbs nosotros-hero-breadcrumbs">
              <Link href="/">Inicio</Link>
              <span>/</span>
              <span>Nosotros</span>
            </div>

            <div className="nosotros-hero">
              <div className="nosotros-hero-content">
                <span className="nosotros-hero-badge"><UsersRound size={17} aria-hidden="true" /> Nosotros</span>
                <h1 className="nosotros-title">
                  ¿Quiénes <span>somos?</span>
                </h1>
                <p className="nosotros-lead-text">
                  Somos una empresa dedicada a brindar capacitación industrial integral para elevar
                  la productividad, la seguridad y la competitividad de las organizaciones.
                </p>
                <p className="nosotros-hero-supporting-copy">
                  Nuestro equipo de instructores certificados aporta experiencia en distintas ramas
                  industriales y diseña soluciones a la medida de cada empresa.
                </p>
                <div className="nosotros-hero-proof" aria-label="Fortalezas de PROCICATS5">
                  <div><ShieldCheck aria-hidden="true" /><span>Instructores<br />certificados</span></div>
                  <div><Factory aria-hidden="true" /><span>Experiencia<br />industrial</span></div>
                  <div><Building2 aria-hidden="true" /><span>Soluciones<br />a la medida</span></div>
                </div>
              </div>

              <div className="nosotros-hero-visual">
                <div className="nosotros-hero-visual-accent" aria-hidden="true" />
                <ul className="nosotros-hero-polaroids" aria-label="Momentos de capacitación PROCICATS5">
                  {nosotrosHeroPhotos.map((photo, index) => (
                    <li className={`nosotros-polaroid nosotros-polaroid--${index + 1}`} key={photo.src}>
                      <figure>
                        <div className="nosotros-polaroid-photo">
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            preload={index === 2}
                            sizes="(max-width: 700px) 46vw, (max-width: 1100px) 30vw, 16vw"
                          />
                        </div>
                      </figure>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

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
