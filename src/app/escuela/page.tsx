import type { Metadata } from "next";
import Link from "next/link";
import {
  GraduationCap,
  HardHat,
  Flame,
  Zap,
  ShieldCheck,
  ArrowUpRight,
  MapPin,
  Clock,
  Phone,
  CheckCircle2,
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
      <div className="preview-bar">
        PROPUESTA VISUAL{" "}
        <span>Escuela Técnica PROCICATS5 · Próxima Apertura Presencial</span>
      </div>

      <SiteHeader />

      <main className="container section">
        {/* Breadcrumb */}
        <div className="breadcrumbs">
          <Link href="/">Inicio</Link>
          <span>/</span>
          <span>Nuestra Escuela</span>
        </div>

        {/* Hero Grid */}
        <div className="school-grid" style={{ marginBottom: "80px" }}>
          <div>
            <p className="eyebrow light">UN NUEVO ESPACIO PARA CRECER</p>
            <h1 style={{ fontSize: "clamp(36px, 4vw, 54px)", fontWeight: "800", lineHeight: "1.15", letterSpacing: "-1.5px" }}>
              El conocimiento
              <br />
              también necesita
              <br />
              <em>un lugar.</em>
            </h1>
            <p style={{ fontSize: "14px", lineHeight: "1.9", color: "#dbe5ff", marginBlock: "24px" }}>
              Estamos preparando el siguiente capítulo: una escuela técnica
              presencial diseñada desde cero para conectar el aprendizaje teórico
              con la práctica intensiva en talleres y simuladores industriales.
            </p>
            <a href="#registro" className="button button-white">
              Quiero saber más de la apertura <ArrowUpRight size={18} />
            </a>
            <small style={{ display: "block", fontSize: "9px", color: "#ccd9fb", marginTop: "16px" }}>
              Ubicación, instalaciones y fecha de apertura por confirmar.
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
            <span className="school-photo-note">Imagen de referencia</span>
          </div>
        </div>

        {/* Instalaciones Proyectadas */}
        <div style={{ marginBottom: "80px" }}>
          <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 45px" }}>
            <p className="eyebrow">INFRAESTRUCTURA DE VANGUARDIA</p>
            <h2 style={{ fontSize: "28px", fontWeight: "800", letterSpacing: "-0.8px" }}>
              Instalaciones diseñadas para la práctica real.
            </h2>
            <p style={{ color: "var(--muted)", fontSize: "14px", marginTop: "8px" }}>
              La teoría cobra sentido cuando el participante opera el equipo con sus
              propias manos en un ambiente controlado y seguro.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
            }}
          >
            {facilities.map((fac) => {
              const IconComp = fac.icon;
              return (
                <div
                  key={fac.title}
                  style={{
                    background: "rgba(13, 22, 40, 0.75)",
                    border: "1px solid var(--line)",
                    borderRadius: "8px",
                    padding: "32px 26px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                  className="area-card"
                >
                  <div
                    style={{
                      background: "rgba(43,92,219,0.15)",
                      color: "var(--blue)",
                      width: "48px",
                      height: "48px",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <IconComp size={24} />
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: "800", color: "#ffffff" }}>
                    {fac.title}
                  </h3>
                  <p style={{ fontSize: "13px", color: "var(--muted)", lineHeight: "1.8" }}>
                    {fac.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modelo Educativo */}
        <div
          style={{
            background: "rgba(12, 20, 36, 0.7)",
            border: "1px solid var(--line)",
            borderRadius: "8px",
            padding: "40px",
            marginBottom: "80px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "36px",
            alignItems: "center",
          }}
        >
          <div>
            <span
              style={{
                fontSize: "10px",
                fontWeight: "800",
                letterSpacing: "1.5px",
                color: "var(--orange)",
                textTransform: "uppercase",
              }}
            >
              MODELO VIVENCIAL
            </span>
            <h2 style={{ fontSize: "24px", fontWeight: "800", color: "#ffffff", marginTop: "8px" }}>
              80% práctica en simulador · 20% fundamentación técnica
            </h2>
            <p style={{ fontSize: "13px", color: "var(--muted)", lineHeight: "1.8", marginTop: "12px" }}>
              Nuestras sesiones presenciales permiten al operador equivocarse y corregir
              en el simulador, no en la planta ni en una situación de emergencia real.
            </p>
          </div>

          <div style={{ display: "grid", gap: "14px" }}>
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <CheckCircle2 color="#22c55e" size={20} />
              <span style={{ fontSize: "13px", color: "#f1f5f9" }}>
                Grupos reducidos para garantizar atención personalizada
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <CheckCircle2 color="#22c55e" size={20} />
              <span style={{ fontSize: "13px", color: "#f1f5f9" }}>
                Equipo de protección personal (EPP) homologado incluido
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <CheckCircle2 color="#22c55e" size={20} />
              <span style={{ fontSize: "13px", color: "#f1f5f9" }}>
                Constancias con valor curricular y formato DC-3 STPS
              </span>
            </div>
          </div>
        </div>

        {/* Ubicación y mapa */}
        <section className="school-location" id="ubicacion">
          <div className="school-location-info">
            <p className="eyebrow">UBICACIÓN</p>
            <h2>
              ¿Dónde
              <br />
              <span>encontrarnos?</span>
            </h2>
            <div className="contact-row">
              <MapPin />
              <span>
                <small>DIRECCIÓN</small>
                {school.address}
                <br />
                {school.city}
              </span>
            </div>
            <div className="contact-row">
              <Clock />
              <span>
                <small>HORARIO</small>
                {school.schedule}
              </span>
            </div>
            <a className="contact-row" href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">
              <Phone />
              <span>
                <small>WHATSAPP</small>
                {contact.whatsappLabel}
              </span>
              <ArrowUpRight />
            </a>
            <div className="school-location-actions">
              <a className="button button-small" href={mapLinkUrl(school.mapQuery)} target="_blank" rel="noreferrer">
                Cómo llegar <ArrowUpRight size={16} />
              </a>
              <Link className="text-link" href="/contacto">
                Pedir informes <ArrowUpRight size={16} />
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
      </main>

      <SiteFooter />
    </>
  );
}

