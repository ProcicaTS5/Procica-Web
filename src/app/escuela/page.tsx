import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  GraduationCap,
  HardHat,
  Flame,
  Zap,
  ShieldCheck,
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Clock,
  Phone,
  Mail,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { canonical } from "@/lib/site";
import { contact, school, mapEmbedUrl, mapLinkUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Nuestra Escuela Presencial | PROCICATS5",
  description:
    "Conoce el proyecto de la Escuela Técnica PROCICATS5: un espacio físico especializado en capacitación práctica, simuladores y seguridad industrial.",
  alternates: { canonical: canonical("/escuela") },
};

const photo = (id: string, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const facilities = [
  {
    icon: HardHat,
    title: "Torre de Entrenamiento en Alturas",
    desc: "Estructura vertical diseñada para prácticas reales de ascenso, descenso controlado, colocación de líneas de vida y rescate técnico en suspensión.",
  },
  {
    icon: Zap,
    title: "Taller Electromecánico y LOTO",
    desc: "Bancos de prueba, tableros de control industrial y estaciones de bloqueo y etiquetado para simular desenergización y mantenimiento seguro.",
  },
  {
    icon: Flame,
    title: "Campo de Prácticas Contra Incendios",
    desc: "Área controlada con simuladores de fuego real para dominar la técnica de uso de extintores, hidratación y coordinación de brigadistas.",
  },
  {
    icon: ShieldCheck,
    title: "Módulo de Espacios Confinados",
    desc: "Cápsula de simulación con monitoreo atmosférico, trípode de rescate y protocolos de ventilación y entrada segura (NOM-033-STPS).",
  },
];

export default function EscuelaPage() {
  return (
    <>
      <SiteHeader />

      <main className="container section">
        {/* Breadcrumb */}
        <div className="breadcrumbs">
          <Link href="/">Inicio</Link>
          <span>/</span>
          <span>Nuestra Escuela</span>
        </div>

        {/* Hero Grid con Mascota Escolar */}
        <div className="school-grid" style={{ marginBottom: "80px" }}>
          <div>
            <p className="eyebrow light">
              <span /> UN NUEVO ESPACIO PARA CRECER
            </p>
            <h1 className="page-hero-title">
              El conocimiento
              <br />
              también necesita
              <br />
              <em>un lugar.</em>
            </h1>
            <p className="page-hero-lead" style={{ marginBlock: "20px 28px" }}>
              Estamos preparando el siguiente capítulo: una escuela técnica
              presencial diseñada desde cero para conectar el aprendizaje teórico
              con la práctica intensiva en talleres y simuladores industriales.
            </p>
            <a href="#ubicacion" className="button button-white">
              Conocer ubicación y apertura <ArrowUpRight size={18} />
            </a>
            <small style={{ display: "block", fontSize: "11px", color: "#94a3b8", marginTop: "16px" }}>
              Instalaciones homologadas con acreditación oficial STPS.
            </small>
          </div>

          <div className="school-visual">
            <div
              className="school-photo"
              role="img"
              aria-label="Fotografía ilustrativa de un espacio de aprendizaje industrial"
              style={{
                backgroundImage: `url(${photo("photo-1524178232363-1fb2b075b655")})`,
              }}
            />
            <Image
              className="school-mascot"
              src="/images/mascots/beaver-school-uniform.png"
              alt="Castor PROCICA con uniforme escolar presentando el aula"
              width={555}
              height={658}
              priority
            />
            <div className="school-stamp">
              <GraduationCap size={32} />
              <strong>
                Aprender.
                <br />
                Practicar.
                <br />
                Avanzar.
              </strong>
            </div>
            <span className="school-photo-note">Sede industrial propia</span>
          </div>
        </div>

        {/* Instalaciones Proyectadas */}
        <section style={{ marginBottom: "80px" }}>
          <div className="section-heading">
            <div>
              <p className="eyebrow">INFRAESTRUCTURA DE VANGUARDIA</p>
              <h2>
                Instalaciones diseñadas
                <br />
                <span>para la práctica real.</span>
              </h2>
            </div>
            <p>
              La teoría cobra sentido cuando el participante opera el equipo con sus
              propias manos en un ambiente controlado y seguro.
            </p>
          </div>

          <div className="industrial-cards-grid">
            {facilities.map((fac) => {
              const IconComp = fac.icon;
              return (
                <div key={fac.title} className="industrial-card">
                  <div className="industrial-card-icon">
                    <IconComp size={24} />
                  </div>
                  <h3 className="industrial-card-title">{fac.title}</h3>
                  <p className="industrial-card-text">{fac.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Modelo Educativo Vivencial */}
        <section className="industrial-feature-card">
          <div>
            <span className="industrial-feature-badge">
              <Sparkles size={14} /> MODELO VIVENCIAL
            </span>
            <h2 className="industrial-feature-title">
              80% práctica en simulador · 20% fundamentación técnica
            </h2>
            <p className="industrial-feature-text">
              Nuestras sesiones presenciales permiten al operador equivocarse y corregir
              en el simulador, no en la planta ni en una situación de emergencia real.
            </p>
          </div>

          <div className="check-list" style={{ gap: "16px" }}>
            <span style={{ fontSize: "14px", color: "#f1f5f9" }}>
              <CheckCircle2 color="#22c55e" size={20} />
              Grupos reducidos para garantizar atención personalizada
            </span>
            <span style={{ fontSize: "14px", color: "#f1f5f9" }}>
              <CheckCircle2 color="#22c55e" size={20} />
              Equipo de protección personal (EPP) homologado incluido
            </span>
            <span style={{ fontSize: "14px", color: "#f1f5f9" }}>
              <CheckCircle2 color="#22c55e" size={20} />
              Constancias con valor curricular y formato DC-3 STPS
            </span>
          </div>
        </section>

        {/* Ubicación y mapa con Señalética Industrial */}
        <section className="school-location" id="ubicacion" style={{ marginBottom: "80px" }}>
          <div className="school-location-info">
            <p className="eyebrow">UBICACIÓN & SEDE</p>
            <h2>
              ¿Dónde
              <br />
              <span>encontrarnos?</span>
            </h2>
            <p style={{ color: "var(--muted)", fontSize: "14px", marginBottom: "20px" }}>
              Visítanos para conocer nuestras aulas y simuladores técnicos.
            </p>

            <div className="home-cta-contact-list" style={{ width: "100%", marginBottom: "24px" }}>
              <a href={mapLinkUrl(school.mapQuery)} target="_blank" rel="noreferrer">
                <span className="home-cta-sign home-cta-sign--location">
                  <MapPin aria-hidden="true" />
                </span>
                <span>
                  <small>DIRECCIÓN</small>
                  {school.address}, {school.city}
                </span>
                <ArrowUpRight aria-hidden="true" />
              </a>

              <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">
                <span className="home-cta-sign home-cta-sign--whatsapp">
                  <Phone aria-hidden="true" />
                </span>
                <span>
                  <small>WHATSAPP</small>
                  {contact.whatsappLabel}
                </span>
                <ArrowUpRight aria-hidden="true" />
              </a>

              <a href={`mailto:${contact.email}`}>
                <span className="home-cta-sign home-cta-sign--email">
                  <Mail aria-hidden="true" />
                </span>
                <span>
                  <small>HORARIO DE ATENCIÓN</small>
                  {school.schedule}
                </span>
                <Clock aria-hidden="true" />
              </a>
            </div>

            <div className="school-location-actions">
              <a className="button" href={mapLinkUrl(school.mapQuery)} target="_blank" rel="noreferrer">
                Abrir en Google Maps <ArrowUpRight size={16} />
              </a>
              <Link className="button button-outline" href="/contacto">
                Solicitar visita <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="school-map">
            <iframe
              title={`Mapa de ubicación de ${school.name}`}
              src={mapEmbedUrl(school.mapQuery)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>

        {/* CTA Contacto Estilo Home */}
        <section className="home-cta-band" style={{ borderRadius: "12px", overflow: "hidden" }}>
          <div className="section container home-cta">
            <div className="home-cta-copy">
              <p className="eyebrow">FORMA PARTE DE LA ESCUELA</p>
              <h2>
                ¿Listo para vivir la
                <br />
                <span>experiencia presencial?</span>
              </h2>
              <p className="home-cta-lead">
                Pregunta por los próximos inicios de curso y calendarios de grupos abiertos.
              </p>
            </div>
            <div className="home-cta-panel">
              <Link className="button" href="/contacto">
                Inscribirme o pedir informes <ArrowUpRight size={18} />
              </Link>
              <div className="home-cta-contact-list" role="group" aria-label="Información de contacto">
                <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">
                  <span className="home-cta-sign home-cta-sign--whatsapp"><Phone aria-hidden="true" /></span>
                  <span><small>WHATSAPP DIRECTO</small>{contact.whatsappLabel}</span>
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
