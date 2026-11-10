"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Course } from "@/lib/course-types";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Clock3,
  Users,
  MapPin,
  Mail,
  Phone,
  MessageSquare,
} from "lucide-react";
import { ExperienceSection } from "@/components/experience-section";
import { HeroMascotStage } from "@/components/hero-mascot-stage";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { contact, school } from "@/lib/contact";

const photo = (id: string, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export function HomeClient({ courses }: { courses: Course[] }) {
  const [summarySignFlipped, setSummarySignFlipped] = useState(false);

  return (
    <>
      <div className="preview-bar">
        PROPUESTA VISUAL{" "}
        <span>
          Una primera mirada al futuro de PROCICATS5 · Contenido de ejemplo
        </span>
      </div>
      <SiteHeader />
      <main>
        {/* HERO */}
        <section
          className="hero"
          id="inicio"
          onPointerMove={(event) => {
            const bounds = event.currentTarget.getBoundingClientRect();
            event.currentTarget.style.setProperty(
              "--pointer-x",
              String((event.clientX - bounds.left) / bounds.width - 0.5),
            );
            event.currentTarget.style.setProperty(
              "--pointer-y",
              String((event.clientY - bounds.top) / bounds.height - 0.5),
            );
          }}
          onPointerLeave={(event) => {
            event.currentTarget.style.setProperty("--pointer-x", "0");
            event.currentTarget.style.setProperty("--pointer-y", "0");
          }}
        >
          <div className="hero-atmosphere" aria-hidden="true" />
          <div className="container hero-content">
            <p className="eyebrow light">
              <span /> CONOCIMIENTO QUE SE PONE EN PRÁCTICA
            </p>
            <h1>
              El siguiente nivel
              <br />
              de tu equipo
              <br />
              empieza <em>aquí.</em>
            </h1>
            <p className="hero-description">
              Capacitación industrial para trabajar con seguridad, desarrollar
              habilidades y construir un mejor futuro.
            </p>
            <div className="hero-buttons">
              <Link className="button" href="/cursos">
                Explorar capacitaciones <ArrowUpRight size={18} />
              </Link>
              <Link className="button button-outline" href="/contacto">
                Capacitar a mi empresa <ArrowRight size={18} />
              </Link>
            </div>
            <div className="hero-bottom">
              <span>
                <ShieldCheck size={19} /> Seguridad en cada aprendizaje
              </span>
              <span>
                <Users size={19} /> Personas mejor preparadas
              </span>
            </div>
          </div>
          <HeroMascotStage />
        </section>

        {/* CIFRAS */}
        <div className="trust-strip">
          <div
            className="trust-tape"
            role="img"
            aria-label="110 cursos de capacitación / Enfoque práctico, aprender para aplicar / A tu medida, personas y organizaciones / Modalidades flexibles"
          >
            <div className="trust-tape-lane">
              <div className="trust-tape-track" aria-hidden="true">
                {[0, 1].map((copy) => (
                  <div className="trust-tape-group" key={copy}>
                    <span className="trust-tape-item">110 CURSOS DE CAPACITACIÓN</span>
                    <span className="trust-tape-item">ENFOQUE PRÁCTICO · APRENDER PARA APLICAR</span>
                    <span className="trust-tape-item">A TU MEDIDA · PERSONAS Y ORGANIZACIONES</span>
                    <span className="trust-tape-item">MODALIDADES FLEXIBLES</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RESUMEN NOSOTROS */}
        <section className="home-summary-section">
          <div className="section container home-summary">
            <div className={`home-summary-sign-hanger${summarySignFlipped ? " is-flipped" : ""}`}>
              <div className="home-summary-sign-sway">
                <span className="home-summary-sign-cord home-summary-sign-cord--left" aria-hidden="true" />
                <span className="home-summary-sign-cord home-summary-sign-cord--right" aria-hidden="true" />
                <div className="home-summary-sign-flipper">
                  <div className="home-summary-sign-face home-summary-sign-face--front">
                    <h2>
                      Preparar personas.
                      <br />
                      <span>Impulsar empresas.</span>
                    </h2>
                    <button
                      type="button"
                      className="home-summary-sign-turn"
                      aria-label="Voltear el letrero para ver más información"
                      aria-expanded={summarySignFlipped}
                      tabIndex={summarySignFlipped ? -1 : 0}
                      onClick={() => setSummarySignFlipped(true)}
                    >
                      <ArrowRight size={28} />
                    </button>
                  </div>
                  <div className="home-summary-sign-face home-summary-sign-face--back" aria-hidden={!summarySignFlipped}>
                    <div>
                      <span className="home-summary-sign-kicker">CAPACITACIÓN INDUSTRIAL</span>
                      <p>Seguridad que se aprende. Habilidades que hacen avanzar.</p>
                    </div>
                    <button
                      type="button"
                      className="home-summary-sign-turn"
                      aria-label="Volver al frente del letrero"
                      aria-expanded={summarySignFlipped}
                      tabIndex={summarySignFlipped ? 0 : -1}
                      onClick={() => setSummarySignFlipped(false)}
                    >
                      <ArrowLeft size={28} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <p>
                Acompañamos a organizaciones y profesionales con capacitación
                industrial vivencial, enfocada en seguridad, productividad y apego
                normativo real en planta.
              </p>
              <div className="check-list home-summary-list">
                <span>
                  <ArrowRight aria-hidden="true" /> Programas a la medida de los riesgos de tu planta
                </span>
                <span>
                  <ArrowRight aria-hidden="true" /> Instructores con trayectoria en campo
                </span>
                <span>
                  <ArrowRight aria-hidden="true" /> Constancias de competencias laborales (DC-3)
                </span>
              </div>
              <Link className="text-link" href="/nosotros">
                Conoce nuestra historia, misión y valores <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* CARRUSEL DE EMPRESAS */}
        <div className="experience-band">
          <ExperienceSection />
          <div className="container home-section-link">
            <Link className="text-link" href="/experiencia">
              Ver galería y proyectos por empresa <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        {/* CURSOS MÁS SOLICITADOS */}
        <section className="section container" id="cursos">
          <div className="section-heading">
            <div>
              <p className="eyebrow">LOS MÁS SOLICITADOS</p>
              <h2>
                Aprende hoy.
                <br />
                <span>Hazlo mejor mañana.</span>
              </h2>
            </div>
            <p>
              Una muestra de las capacitaciones con mayor demanda.
              <br />
              {courses.some((course) => course.isDemo) && (
                <strong className="sample-tag">Cursos ilustrativos</strong>
              )}
            </p>
          </div>
          <div className="course-grid">
            {courses.map((course) => (
              <Link
                key={course.id}
                className="course-card"
                href={`/cursos/${course.slug}/`}
              >
                <div
                  className="course-image"
                  style={{ backgroundImage: `url("${course.image}")` }}
                >
                  <span>
                    {course.isDemo ? "PROGRAMA DE EJEMPLO" : course.modality}
                  </span>
                </div>
                <div className="course-body">
                  <span className="course-category">{course.category}</span>
                  <h3>{course.title}</h3>
                  <div className="course-footer">
                    <span>
                      <Clock3 size={15} /> {course.duration}
                    </span>
                    <span className="course-arrow">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <Link className="text-link" href="/cursos/">
            Ver catálogo completo y paquetes <ArrowRight size={18} />
          </Link>
        </section>

        {/* ETIQUETA ESCUELA */}
        <section className="school-section" id="escuela">
          <div className="container school-grid">
            <div>
              <p className="eyebrow light">UN NUEVO ESPACIO PARA CRECER</p>
              <h2>
                El conocimiento
                <br />
                también necesita
                <br />
                <em>un lugar.</em>
              </h2>
              <p>
                Conoce nuestra escuela presencial: instalaciones, ubicación y
                todo lo que necesitas para formarte con práctica real.
              </p>
              <Link href="/escuela" className="button button-white">
                Conocer la escuela <ArrowUpRight size={18} />
              </Link>
            </div>
            <div className="school-visual">
              <div
                className="school-photo"
                role="img"
                aria-label="Fotografía ilustrativa de un espacio de aprendizaje"
                style={{
                  backgroundImage: `url(${photo("photo-1524178232363-1fb2b075b655")})`,
                }}
              />
              <Image
                className="school-mascot"
                src="/images/mascots/beaver-school-uniform.png"
                alt="Castor PROCICA con polo blanco, jeans y botas amarillas, presentando el aula"
                width={555}
                height={658}
                priority
              />
              <div className="school-stamp">
                <MapPin size={32} />
                <strong>
                  Aprender.
                  <br />
                  Practicar.
                  <br />
                  Avanzar.
                </strong>
              </div>
              <span className="school-photo-note">Imagen de referencia</span>
            </div>
          </div>
        </section>

        {/* CTA CONTACTO */}
        <section className="home-cta-band">
          <div className="section container home-cta">
            <div className="home-cta-copy">
              <p className="eyebrow">EL PRIMER PASO ES CONVERSAR</p>
              <h2>
                Tu equipo tiene potencial.
                <br />
                <span>Hagámoslo crecer.</span>
              </h2>
              <p className="home-cta-lead">
                Escríbenos para encontrar la capacitación que mejor se adapte a tu equipo.
              </p>
            </div>
            <div className="home-cta-panel">
              <Link className="button" href="/contacto">
                <MessageSquare size={18} /> Solicitar información <ArrowUpRight size={18} />
              </Link>
              <div className="home-cta-contact-list" role="group" aria-label="Información de contacto">
                <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">
                  <span className="home-cta-sign home-cta-sign--whatsapp"><Phone aria-hidden="true" /></span>
                  <span><small>WHATSAPP</small>{contact.whatsappLabel}</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
                <a href={`mailto:${contact.email}`}>
                  <span className="home-cta-sign home-cta-sign--email"><Mail aria-hidden="true" /></span>
                  <span><small>CORREO</small>{contact.email}</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
                <Link href="/escuela#ubicacion">
                  <span className="home-cta-sign home-cta-sign--location"><MapPin aria-hidden="true" /></span>
                  <span><small>UBICACIÓN</small>{school.city}</span>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
