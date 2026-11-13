import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Construction,
  ArrowLeft,
  ArrowUpRight,
  Phone,
  Mail,
  Clock,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { canonical } from "@/lib/site";
import { contact } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Centro Evaluador | Próximamente | PROCICATS5",
  description:
    "Página en desarrollo. Próximamente encontrarás información sobre nuestro Centro Evaluador de Competencias Laborales en PROCICATS5.",
  alternates: { canonical: canonical("/centro-evaluador") },
};

export default function CentroEvaluadorPage() {
  return (
    <>
      <SiteHeader />

      <main className="container section">
        {/* Breadcrumb */}
        <div className="breadcrumbs">
          <Link href="/">Inicio</Link>
          <span>/</span>
          <span>Centro Evaluador</span>
        </div>

        {/* Sección Próximamente / En Desarrollo */}
        <section className="eval-dev-card">
          <div className="eval-dev-atmosphere" aria-hidden="true" />

          <div className="eval-dev-grid">
            <div className="eval-dev-info">
              <div className="eval-dev-badge">
                <span className="eval-dev-pulse" />
                <Construction size={14} />
                <span>PÁGINA EN DESARROLLO</span>
              </div>

              <h1 className="eval-dev-title">
                Próximamente<span>...</span>
              </h1>

              <h2 className="eval-dev-subtitle">
                Centro Evaluador de Competencias Laborales
              </h2>

              <p className="eval-dev-desc">
                Actualmente nos encontramos integrando los contenidos oficiales,
                estándares de competencia y procesos de acreditación para esta
                sección.
              </p>

              <div className="eval-dev-status-box">
                <Clock size={18} className="eval-dev-icon" />
                <div>
                  <strong>Información en proceso de integración</strong>
                  <p>
                    Muy pronto estará disponible el catálogo de certificaciones,
                    requisitos de evaluación y dictámenes de procedencia oficial.
                  </p>
                </div>
              </div>

              <div className="eval-dev-actions">
                <Link className="button" href="/cursos">
                  Ver Capacitaciones Disponibles <ArrowUpRight size={18} />
                </Link>
                <Link className="button-outline" href="/">
                  <ArrowLeft size={16} /> Volver al Inicio
                </Link>
              </div>

              <div className="eval-dev-contact">
                <p>¿Requieres información anticipada para tu empresa?</p>
                <div className="eval-dev-contact-row">
                  <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">
                    <Phone size={14} /> WhatsApp: {contact.whatsappLabel}
                  </a>
                  <a href={`mailto:${contact.email}`}>
                    <Mail size={14} /> {contact.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="eval-dev-visual">
              <div className="eval-dev-visual-glow" aria-hidden="true" />
              <Image
                src="/images/mascots/beaver-maintenance.png"
                alt="Castor PROCICATS5 con overol y herramientas, representando página en desarrollo"
                width={420}
                height={500}
                priority
                className="eval-dev-mascot"
              />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
