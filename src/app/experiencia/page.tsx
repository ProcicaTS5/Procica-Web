import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ExperienceGallery } from "@/components/experience-gallery";
import { companyWork } from "@/data/experience";
import { canonical } from "@/lib/site";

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

        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPERIENCIA QUE SE VE</p>
            <h1 className="catalog-title">
              Capacitaciones
              <br />
              <span>en campo.</span>
            </h1>
          </div>
          <p>
            Cada fotografía indica el curso impartido y la empresa para la que se realizó.
            Haz clic en una foto para ver el detalle.
          </p>
        </div>

        {/* Galería */}
        <ExperienceGallery />

        {/* Empresas y trabajos */}
        <section className="xp-companies-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">EMPRESAS QUE CONFÍAN EN NOSOTROS</p>
              <h2>
                ¿Para quién y
                <br />
                <span>qué hemos trabajado?</span>
              </h2>
            </div>
            <p>Relaciones y programas de ejemplo, pendientes de confirmación por la empresa.</p>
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
                        <CheckCircle2 size={14} /> {w}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="home-cta">
          <div>
            <p className="eyebrow">SUMA A TU EMPRESA</p>
            <h2>
              ¿Listo para capacitar
              <br />
              <span>a tu equipo?</span>
            </h2>
          </div>
          <Link className="button" href="/contacto">
            Solicitar propuesta <ArrowRight size={18} />
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
