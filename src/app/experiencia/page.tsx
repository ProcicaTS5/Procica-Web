import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Phone, Mail } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ExperienceGallery } from "@/components/experience-gallery";
import { companyWork } from "@/data/experience";
import { canonical } from "@/lib/site";
import { contact } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Experiencia | PROCICATS5",
  description:
    "Galería de capacitaciones impartidas por PROCICATS5 y empresas para las que hemos trabajado.",
  alternates: { canonical: canonical("/experiencia") },
};

export default function ExperienciaPage() {
  return (
    <>
      <SiteHeader />
      <main className="container section">
        <div className="breadcrumbs">
          <Link href="/">Inicio</Link>
          <span>/</span>
          <span>Experiencia</span>
        </div>

        {/* Hero Section con atmósfera industrial */}
        <section className="page-hero-banner">
          <div className="page-hero-atmosphere" aria-hidden="true" />
          <div className="page-hero-content">
            <p className="eyebrow light">
              <span /> EVIDENCIA EN PLANTA & CASOS REALES
            </p>
            <h1 className="page-hero-title">
              Capacitaciones
              <br />
              <span>en campo.</span>
            </h1>
            <p className="page-hero-lead">
              Acompañamos a organizaciones líderes de los sectores automotriz, metalmecánico,
              químico y de manufactura pesada con formación técnica rigurosa y aplicación directa en piso de producción.
            </p>
          </div>
        </section>

        {/* Galería Dinámica */}
        <section style={{ marginBottom: "80px" }}>
          <div className="section-heading">
            <div>
              <p className="eyebrow">REGISTRO FOTOGRÁFICO</p>
              <h2>
                Galería de <span>prácticas.</span>
              </h2>
            </div>
            <p>
              Cada fotografía indica el curso impartido y la empresa para la que se realizó.
              Haz clic en una foto para ver el detalle.
            </p>
          </div>

          <ExperienceGallery />
        </section>

        {/* Empresas y trabajos */}
        <section className="xp-companies-section" style={{ marginBottom: "80px" }}>
          <div className="section-heading">
            <div>
              <p className="eyebrow">ALIANZAS & CONFIANZA</p>
              <h2>
                ¿Para quién y
                <br />
                <span>qué hemos trabajado?</span>
              </h2>
            </div>
            <p>Colaboraciones y programas de formación técnica continua en planta.</p>
          </div>

          <div className="xp-companies">
            {companyWork.map((c) => (
              <article key={c.name} className="xp-company">
                <div className="xp-company-logo">
                  <Image src={c.logo} alt={`Logotipo de ${c.name}`} width={200} height={120} unoptimized />
                </div>
                <div>
                  <h3>{c.name}</h3>
                  <span className="xp-company-sector">{c.sector}</span>
                  <ul>
                    {c.work.map((w) => (
                      <li key={w}>
                        <CheckCircle2 size={14} color="var(--blue, #1d72fe)" /> {w}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CTA Contacto Estilo Home */}
        <section className="home-cta-band" style={{ borderRadius: "12px", overflow: "hidden" }}>
          <div className="section container home-cta">
            <div className="home-cta-copy">
              <p className="eyebrow">SUMA A TU EMPRESA</p>
              <h2>
                ¿Listo para capacitar
                <br />
                <span>a tu equipo?</span>
              </h2>
              <p className="home-cta-lead">
                Platícanos tus objetivos y te preparamos un programa con validez oficial ante la STPS y aplicación inmediata en planta.
              </p>
            </div>
            <div className="home-cta-panel">
              <Link className="button" href="/contacto">
                Solicitar propuesta <ArrowUpRight size={18} />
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
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
