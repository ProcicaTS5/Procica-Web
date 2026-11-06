import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, HardHat, Users, ClipboardCheck, Award } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { InteractiveBrandMark } from "@/components/interactive-brand-mark";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nosotros | PROCICATS5",
  description:
    "Conoce a PROCICATS5: nuestra historia, misión, visión y valores en capacitación y seguridad industrial.",
  alternates: { canonical: canonical("/nosotros") },
};

// Historia de ejemplo: sustituir por los hitos reales de la empresa.
const history = [
  { year: "Inicios", title: "Nace PROCICATS5", text: "Un equipo de instructores con experiencia en planta decide profesionalizar la capacitación en seguridad industrial." },
  { year: "Crecimiento", title: "Primeras empresas automotrices", text: "Comenzamos a capacitar personal de armadoras y proveedores de la región Puebla–Tlaxcala." },
  { year: "Consolidación", title: "Más de 100 cursos", text: "Ampliamos el catálogo a formación técnica, normatividad y respuesta a emergencias." },
  { year: "Hoy", title: "Escuela y Centro Evaluador", text: "Preparamos nuestra escuela presencial y el centro de evaluación de competencias laborales." },
];

const method = [
  { icon: HardHat, title: "80% práctica", text: "Aprendizaje vivencial con equipo real y escenarios de planta." },
  { icon: Users, title: "Grupos a la medida", text: "Programas adaptados a turnos, riesgos y perfiles de cada empresa." },
  { icon: ClipboardCheck, title: "Apego normativo", text: "Contenidos alineados a las NOM de la STPS aplicables." },
  { icon: Award, title: "Constancias DC-3", text: "Documentación oficial de competencias para tu personal." },
];

export default function NosotrosPage() {
  return (
    <>
      <SiteHeader />
      <main className="container section">
        <div className="breadcrumbs">
          <Link href="/">Inicio</Link>
          <span>/</span>
          <span>Nosotros</span>
        </div>

        <div className="section-heading">
          <div>
            <p className="eyebrow">NUESTRA IDENTIDAD</p>
            <h1 className="catalog-title">
              Capacitación que
              <br />
              <span>transforma.</span>
            </h1>
          </div>
          <p>
            Somos un equipo enfocado en preparar a personas y empresas para trabajar con
            seguridad en el entorno industrial real.
          </p>
        </div>

        {/* Escudo: Misión, Visión, Valores */}
        <section className="nos-block">
          <div className="section-heading-centered">
            <p className="eyebrow">MISIÓN · VISIÓN · VALORES</p>
            <h2>
              El significado de <span>nuestro escudo.</span>
            </h2>
            <p>Haz clic en cada color del escudo para conocer el pilar que representa.</p>
          </div>
          <InteractiveBrandMark />
        </section>

        {/* Historia */}
        <section className="nos-block">
          <div className="section-heading-centered">
            <p className="eyebrow">NUESTRA HISTORIA</p>
            <h2>
              Un camino construido <span>en campo.</span>
            </h2>
          </div>
          <ol className="timeline">
            {history.map((h) => (
              <li key={h.title}>
                <span className="timeline-year">{h.year}</span>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </li>
            ))}
          </ol>
          <p className="catalog-note" style={{ textAlign: "center" }}>
            Historia de ejemplo, pendiente de confirmar con la empresa.
          </p>
        </section>

        {/* Metodología */}
        <section className="nos-block">
          <div className="section-heading-centered">
            <p className="eyebrow">CÓMO TRABAJAMOS</p>
            <h2>
              Nuestra <span>metodología.</span>
            </h2>
          </div>
          <div className="method-grid">
            {method.map(({ icon: Icon, title, text }) => (
              <div key={title} className="area-card">
                <Icon size={28} color="var(--blue)" />
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="home-cta">
          <div>
            <p className="eyebrow">CONVERSEMOS</p>
            <h2>
              Queremos conocer
              <br />
              <span>a tu equipo.</span>
            </h2>
            <div className="check-list">
              <span>
                <Check /> Diagnóstico de necesidades sin costo
              </span>
            </div>
          </div>
          <Link className="button" href="/contacto">
            Contáctanos <ArrowRight size={18} />
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
