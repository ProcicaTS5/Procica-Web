"use client";
import Link from "next/link";
import Image from "next/image";
import type { Course } from "@/lib/course-types";
import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  HardHat,
  Check,
  Clock3,
  Users,
  MapPin,
  GraduationCap,
  Wrench,
  Flame,
  MessageSquare,
} from "lucide-react";
import { ExperienceSection } from "@/components/experience-section";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const photo = (id: string, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export function HomeClient({ courses }: { courses: Course[] }) {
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
          <div className="hero-interactive-layer" aria-hidden="true">
            <div className="hero-course-float hero-course-safety">
              <span className="hero-course-icon">
                <ShieldCheck size={17} />
              </span>
              <span>
                <small>CAPACITACIÓN</small>
                <strong>Seguridad industrial</strong>
              </span>
            </div>
            <div className="hero-course-float hero-course-technical">
              <span className="hero-course-icon">
                <Wrench size={17} />
              </span>
              <span>
                <small>HABILIDADES</small>
                <strong>Formación técnica</strong>
              </span>
            </div>
            <div className="hero-course-float hero-course-emergency">
              <span className="hero-course-icon">
                <Flame size={17} />
              </span>
              <span>
                <small>PREVENCIÓN</small>
                <strong>Respuesta a emergencias</strong>
              </span>
            </div>
          </div>
          <div
            className="hero-mascot"
            aria-label="Castor con equipo de seguridad, mascota de Procica TS5"
          >
            <Image
              src="/images/procica-beaver-mascot.png"
              alt="Castor con casco azul marino y chaleco naranja, balanceándose con un arnés"
              width={1224}
              height={1285}
              priority
            />
          </div>
        </section>

        {/* CIFRAS */}
        <div className="trust-strip">
          <div className="container trust-grid">
            <div>
              <strong>110</strong>
              <span>
                Cursos de capacitación
                <small>Oferta indicada por la empresa</small>
              </span>
            </div>
            <div>
              <HardHat />
              <span>
                Enfoque práctico<small>Aprender para aplicar</small>
              </span>
            </div>
            <div>
              <Users />
              <span>
                A tu medida<small>Personas y organizaciones</small>
              </span>
            </div>
            <div>
              <GraduationCap />
              <span>
                Modalidades flexibles<small>Según el programa disponible</small>
              </span>
            </div>
          </div>
        </div>

        {/* RESUMEN NOSOTROS */}
        <section className="section container home-summary">
          <div>
            <p className="eyebrow">SOMOS PROCICATS5</p>
            <h2>
              Preparar personas.
              <br />
              <span>Impulsar empresas.</span>
            </h2>
          </div>
          <div>
            <p>
              Acompañamos a organizaciones y profesionales con capacitación
              industrial vivencial, enfocada en seguridad, productividad y apego
              normativo real en planta.
            </p>
            <div className="check-list">
              <span>
                <Check /> Programas a la medida de los riesgos de tu planta
              </span>
              <span>
                <Check /> Instructores con trayectoria en campo
              </span>
              <span>
                <Check /> Constancias de competencias laborales (DC-3)
              </span>
            </div>
            <Link className="text-link" href="/nosotros">
              Conoce nuestra historia, misión y valores <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* CARRUSEL DE EMPRESAS */}
        <ExperienceSection />
        <div className="container home-section-link">
          <Link className="text-link" href="/experiencia">
            Ver galería y proyectos por empresa <ArrowRight size={18} />
          </Link>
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
        <section className="section container home-cta">
          <div>
            <p className="eyebrow">EL PRIMER PASO ES CONVERSAR</p>
            <h2>
              Tu equipo tiene potencial.
              <br />
              <span>Hagámoslo crecer.</span>
            </h2>
          </div>
          <Link className="button" href="/contacto">
            <MessageSquare size={18} /> Solicitar información
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
