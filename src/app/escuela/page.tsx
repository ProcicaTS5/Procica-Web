import type { Metadata } from "next";
import Image from "next/image";
import {
  Building2,
  HardHat,
  Flame,
  Zap,
  ShieldCheck,
  ArrowUpRight,
  MapPin,
  Clock,
  Phone,
  Mail,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SchoolHero } from "@/components/school-hero";
import { SchoolCycleCalendar } from "@/components/school-cycle-calendar";
import { canonical } from "@/lib/site";
import { contact, school, mapEmbedUrl, mapLinkUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Nuestra Escuela Presencial | PROCICATS5",
  description:
    "Conoce el proyecto de la Escuela Técnica PROCICATS5: un espacio físico especializado en capacitación práctica, simuladores y seguridad industrial.",
  alternates: { canonical: canonical("/escuela") },
};

const facilities = [
  {
    icon: HardHat,
    accent: "amber",
    title: "Torre de Entrenamiento en Alturas",
    desc: "Estructura vertical diseñada para prácticas reales de ascenso, descenso controlado, colocación de líneas de vida y rescate técnico en suspensión.",
  },
  {
    icon: Zap,
    accent: "blue",
    title: "Taller Electromecánico y LOTO",
    desc: "Bancos de prueba, tableros de control industrial y estaciones de bloqueo y etiquetado para simular desenergización y mantenimiento seguro.",
  },
  {
    icon: Flame,
    accent: "red",
    title: "Campo de Prácticas Contra Incendios",
    desc: "Área controlada con simuladores de fuego real para dominar la técnica de uso de extintores, hidratación y coordinación de brigadistas.",
  },
  {
    icon: ShieldCheck,
    accent: "green",
    title: "Módulo de Espacios Confinados",
    desc: "Cápsula de simulación con monitoreo atmosférico, trípode de rescate y protocolos de ventilación y entrada segura (NOM-033-STPS).",
  },
];

export default function EscuelaPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <SchoolHero />

        <section className="school-facilities-section" aria-labelledby="school-facilities-title">
          <div className="school-facilities-copy">
            <div className="school-facilities-inner">
              <header className="school-facilities-heading">
                <p className="school-facilities-kicker">
                  <Building2 size={17} aria-hidden="true" /> Nuestras instalaciones
                </p>
                <h2 id="school-facilities-title">
                  Instalaciones diseñadas
                  <br />
                  para <span>la práctica real.</span>
                </h2>
                <p>
                  La teoría cobra sentido cuando cada participante opera el equipo con sus propias manos, en un ambiente controlado y seguro.
                </p>
              </header>

              <div className="school-facility-grid">
                {facilities.map((facility) => {
                  const Icon = facility.icon;
                  return (
                    <article
                      key={facility.title}
                      className={`school-facility-card school-facility-card--${facility.accent}`}
                    >
                      <span className="school-facility-icon" aria-hidden="true">
                        <Icon size={27} strokeWidth={2.1} />
                      </span>
                      <div>
                        <h3>{facility.title}</h3>
                        <p>{facility.desc}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>

          <figure className="school-facilities-image">
            <Image
              src="/images/escuela/torre-entrenamiento-concepto.png"
              alt="Visualización conceptual de una torre para entrenamiento en alturas"
              fill
              sizes="(max-width: 900px) 100vw, 36vw"
            />
            <figcaption>Visualización conceptual · Torre de entrenamiento</figcaption>
          </figure>
        </section>

        <div className="container section school-page-content">
        {/* Modelo Educativo Vivencial */}
        <section className="industrial-feature-card" aria-labelledby="school-learning-model-title">
          <div>
            <span className="industrial-feature-badge">
              <Sparkles size={14} /> MODELO VIVENCIAL
            </span>
            <h2 id="school-learning-model-title" className="industrial-feature-title">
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

        <SchoolCycleCalendar />

        {/* Ubicación y mapa con Señalética Industrial */}
        <section className="school-location" id="ubicacion" aria-labelledby="school-location-title">
          <div className="school-location-info">
            <p className="eyebrow">UBICACIÓN & SEDE</p>
            <h2 id="school-location-title">
              ¿Dónde
              <br />
              <span>encontrarnos?</span>
            </h2>
            <p className="school-location-lead">
              Visítanos para conocer nuestras aulas y simuladores técnicos.
            </p>

            <div className="home-cta-contact-list school-location-contact-list">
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
                  <small>CORREO</small>
                  {contact.email}
                </span>
                <ArrowUpRight aria-hidden="true" />
              </a>

              <div className="school-location-schedule">
                <span className="home-cta-sign" aria-hidden="true"><Clock /></span>
                <span><small>HORARIO DE ATENCIÓN</small>{school.schedule}</span>
              </div>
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

        </div>
      </main>

      <SiteFooter />
    </>
  );
}
