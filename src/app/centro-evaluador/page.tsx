import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  ArrowUpRight,
  Phone,
  Mail,
  BadgeCheck,
  Sparkles,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { canonical } from "@/lib/site";
import { contact } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Centro Evaluador de Competencias Laborales | PROCICATS5",
  description:
    "Centro Evaluador acreditado para la evaluación y certificación de competencias laborales en seguridad industrial, formación técnica y estándares de desempeño.",
  alternates: { canonical: canonical("/centro-evaluador") },
};

const steps = [
  {
    step: "01",
    title: "Evaluación Diagnóstica",
    desc: "Identificación inicial del nivel de competencias para determinar si el candidato requiere alineación previa.",
  },
  {
    step: "02",
    title: "Alineación al Estándar",
    desc: "Preparación técnica enfocada en los criterios, reactivos y evidencias requeridas por el estándar de competencia.",
  },
  {
    step: "03",
    title: "Jornada de Evaluación",
    desc: "Aplicación de instrumentos de evaluación en situaciones reales o simuladas: prueba teórica, desempeño práctico y producto documental.",
  },
  {
    step: "04",
    title: "Emisión de Certificado",
    desc: "Dictamen de Procedencia y trámite oficial del Certificado de Competencia Laboral con validez a nivel nacional.",
  },
];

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

        {/* Hero Section con atmósfera industrial */}
        <section className="page-hero-banner">
          <div className="page-hero-atmosphere" aria-hidden="true" />
          <div className="page-hero-content">
            <p className="eyebrow light">
              <span /> EVALUACIÓN Y CERTIFICACIÓN OFICIAL
            </p>
            <h1 className="page-hero-title">
              Centro Evaluador
              <br />
              <span>Acreditado.</span>
            </h1>
            <p className="page-hero-lead">
              Acreditamos los conocimientos, destrezas y desempeños reales de tus
              colaboradores, otorgando certidumbre técnica y validez oficial a tu
              capital humano ante auditorías de clase mundial.
            </p>
          </div>
        </section>

        {/* Highlight Banner con Mascota Evaluadora */}
        <section className="industrial-feature-card">
          <div>
            <span className="industrial-feature-badge">
              <BadgeCheck size={14} /> MÁS ALLÁ DE UNA CONSTANCIA
            </span>
            <h2 className="industrial-feature-title">
              Validez formal para tu empresa y tus colaboradores.
            </h2>
            <p className="industrial-feature-text" style={{ marginBottom: "20px" }}>
              Un proceso de evaluación riguroso donde el trabajador demuestra que
              sabe hacer el trabajo con seguridad, apego a la norma y calidad en
              la ejecución.
            </p>

            <div className="check-list" style={{ gap: "14px" }}>
              <span style={{ fontSize: "13.5px", color: "#f1f5f9" }}>
                <CheckCircle2 color="#22c55e" size={18} />
                Validez oficial en toda la República Mexicana
              </span>
              <span style={{ fontSize: "13.5px", color: "#f1f5f9" }}>
                <CheckCircle2 color="#22c55e" size={18} />
                Cumplimiento con normativas laborales y estándares industriales
              </span>
              <span style={{ fontSize: "13.5px", color: "#f1f5f9" }}>
                <CheckCircle2 color="#22c55e" size={18} />
                Evaluadores certificados con amplia trayectoria en planta
              </span>
              <span style={{ fontSize: "13.5px", color: "#f1f5f9" }}>
                <CheckCircle2 color="#22c55e" size={18} />
                Aplicación en tus instalaciones o en nuestras sedes
              </span>
            </div>
          </div>

          <div className="page-mascot-showcase">
            <Image
              src="/images/mascots/beaver-safety-trainer.png"
              alt="Castor PROCICA evaluador con casco blanco y chaleco reflejante"
              width={420}
              height={500}
              priority
              style={{ maxHeight: "380px", width: "auto" }}
            />
          </div>
        </section>

        {/* Estándares de Competencia */}
        <section style={{ marginBottom: "70px" }}>
          <div className="section-heading-centered" style={{ maxWidth: "780px" }}>
            <p className="eyebrow">PORTAFOLIO DE EVALUACIÓN</p>
            <h2>
              Estándares de <span>Competencia.</span>
            </h2>
            <p>
              Catálogo de estándares en proceso de integración oficial.
              Ponte en contacto con nuestro equipo para consultar los esquemas y sectores disponibles para evaluación.
            </p>
          </div>
        </section>

        {/* Proceso de Certificación en 4 Pasos */}
        <section style={{ marginBottom: "80px" }}>
          <div className="section-heading-centered">
            <p className="eyebrow">PASO A PASO</p>
            <h2>
              ¿Cómo certificarse <span>con nosotros?</span>
            </h2>
            <p>
              Un proceso transparente, ágil y enfocado en el crecimiento profesional
              de cada participante.
            </p>
          </div>

          <div className="eval-steps-grid">
            {steps.map((st) => (
              <div key={st.step} className="eval-step-card">
                <span className="eval-step-number">{st.step}</span>
                <strong style={{ fontSize: "16px", fontWeight: "800", color: "#ffffff" }}>
                  {st.title}
                </strong>
                <p style={{ fontSize: "13px", color: "var(--muted)", lineHeight: "1.7", margin: 0 }}>
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Sección de Contacto Directo con Señalética Home */}
        <section className="home-cta-band" id="contacto" style={{ borderRadius: "12px", overflow: "hidden" }}>
          <div className="section container home-cta">
            <div className="home-cta-copy">
              <p className="eyebrow">CERTIFICA A TU EQUIPO</p>
              <h2>
                Comienza hoy tu proceso
                <br />
                <span>de evaluación.</span>
              </h2>
              <p className="home-cta-lead">
                Ponte en contacto con nuestro equipo de evaluadores para resolver dudas,
                solicitar información de evaluación o coordinar un plan para tu empresa.
              </p>
            </div>

            <div className="home-cta-panel">
              <Link className="button" href="/contacto">
                <Sparkles size={18} /> Solicitar información de evaluación <ArrowUpRight size={18} />
              </Link>

              <div className="home-cta-contact-list" role="group" aria-label="Información de contacto">
                <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">
                  <span className="home-cta-sign home-cta-sign--whatsapp"><Phone aria-hidden="true" /></span>
                  <span><small>WHATSAPP DIRECTO</small>{contact.whatsappLabel}</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>

                <a href={`mailto:${contact.email}`}>
                  <span className="home-cta-sign home-cta-sign--email"><Mail aria-hidden="true" /></span>
                  <span><small>CORREO ELECTRÓNICO</small>{contact.email}</span>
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
