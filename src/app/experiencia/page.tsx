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
  title: "Experiencia | Próximamente | PROCICATS5",
  description:
    "Página en desarrollo. Próximamente encontrarás la galería de casos reales, empresas y experiencia en campo de PROCICATS5.",
  alternates: { canonical: canonical("/experiencia") },
};

export default function ExperienciaPage() {
  return (
    <>
      <SiteHeader />

      <main className="container section">
        {/* Breadcrumb */}
        <div className="breadcrumbs">
          <Link href="/">Inicio</Link>
          <span>/</span>
          <span>Experiencia</span>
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
                Galería de Experiencia y Proyectos en Planta
              </h2>

              <p className="eval-dev-desc">
                Actualmente nos encontramos organizando el registro fotográfico,
                casos de estudio y testimonios de las capacitaciones y
                certificaciones técnicas impartidas directamente en piso de
                producción.
              </p>

              <div className="eval-dev-status-box">
                <Clock size={18} className="eval-dev-icon" />
                <div>
                  <strong>Evidencia fotográfica en proceso de integración</strong>
                  <p>
                    Muy pronto podrás consultar aquí las prácticas de entrenamiento
                    en entornos industriales reales y las organizaciones que confían
                    en nosotros.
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
                <p>¿Requieres conocer casos de éxito o referencias para tu empresa?</p>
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
                src="/images/mascots/beaver-safety-trainer.png"
                alt="Castor PROCICATS5 instructor en planta con casco y chaleco, representando página en desarrollo"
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
