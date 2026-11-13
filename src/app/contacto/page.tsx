import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone, MapPin, MessageSquare, Clock } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ContactForm } from "@/components/contact-form";
import { contact, school, mapLinkUrl } from "@/lib/contact";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto | PROCICATS5",
  description: "Solicita información sobre capacitaciones, paquetes, centro evaluador o la escuela PROCICATS5.",
  alternates: { canonical: canonical("/contacto") },
};

export default function ContactoPage() {
  return (
    <>
      <SiteHeader />
      <main className="container section">
        <div className="breadcrumbs">
          <Link href="/">Inicio</Link>
          <span>/</span>
          <span>Contacto</span>
        </div>

        <div className="contact-page" style={{ marginTop: "16px" }}>
          <div>
            <div className="section-heading" style={{ marginBottom: "24px" }}>
              <div>
                <p className="eyebrow">CANALES DIRECTOS</p>
                <h1 style={{ fontSize: "clamp(30px, 3.5vw, 44px)", fontWeight: 800, letterSpacing: "-1px", color: "#ffffff", margin: "4px 0 10px" }}>
                  CONTACTOS
                </h1>
              </div>
              <p>Respuesta ágil para empresas y profesionales en toda la República.</p>
            </div>

            <div className="home-cta-contact-list contact-direct-channels" role="group" aria-label="Canales de contacto directo" style={{ marginBottom: "28px" }}>
              <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">
                <span className="home-cta-sign home-cta-sign--whatsapp">
                  <Phone aria-hidden="true" />
                </span>
                <span>
                  <small>WHATSAPP EMPRESARIAL</small>
                  {contact.whatsappLabel}
                </span>
                <ArrowUpRight aria-hidden="true" />
              </a>

              <a href={`mailto:${contact.email}`}>
                <span className="home-cta-sign home-cta-sign--email">
                  <Mail aria-hidden="true" />
                </span>
                <span>
                  <small>CORREO ELECTRÓNICO</small>
                  {contact.email}
                </span>
                <ArrowUpRight aria-hidden="true" />
              </a>

              <a href={mapLinkUrl(school.mapQuery)} target="_blank" rel="noreferrer">
                <span className="home-cta-sign home-cta-sign--location">
                  <MapPin aria-hidden="true" />
                </span>
                <span>
                  <small>SEDE & ESCUELA TÉCNICA</small>
                  {school.address}, {school.city}
                </span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>

            <div
              style={{
                background: "rgba(13, 22, 40, 0.55)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "10px",
                padding: "20px 24px",
                display: "flex",
                alignItems: "center",
                gap: "14px",
                color: "#cbd5e1",
                fontSize: "13px",
              }}
            >
              <Clock size={20} color="var(--orange, #ff7a00)" style={{ flexShrink: 0 }} />
              <span>
                <strong style={{ color: "#ffffff" }}>Horario de atención:</strong> {school.schedule}. Guardias activas para emergencias industriales.
              </span>
            </div>
          </div>

          <div
            style={{
              background: "rgba(13, 22, 40, 0.75)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "14px",
              padding: "36px 32px",
              boxShadow: "0 18px 45px rgba(0, 0, 0, 0.4)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
              <MessageSquare size={20} color="var(--blue, #1d72fe)" />
              <h3 style={{ fontSize: "20px", fontWeight: "800", color: "#ffffff", margin: 0 }}>
                Envíanos un mensaje
              </h3>
            </div>
            <ContactForm />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
