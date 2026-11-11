import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

function ChalkLine({ text, startAt = 0 }: { text: string; startAt?: number }) {
  return (
    <span className="school-chalk-line" aria-hidden="true">
      {Array.from(text).map((character, index) => (
        <span
          key={`${character}-${index}`}
          style={{ animationDelay: `${(startAt + index) * 28}ms` }}
        >
          {character === " " ? "\u00a0" : character}
        </span>
      ))}
    </span>
  );
}

export function SchoolHero() {
  return (
    <section className="school-hero" aria-labelledby="school-hero-title">
      <div className="container school-hero-container">
        <div className="breadcrumbs school-hero-breadcrumbs">
          <Link href="/">Inicio</Link>
          <ChevronRight aria-hidden="true" size={14} />
          <span>Nuestra Escuela</span>
        </div>

        <div className="school-classroom-wall">
          <Image
            className="school-classroom-background"
            src="/images/escuela/hero-aula-pizarron.png"
            alt="Pizarrón en un aula de capacitación industrial, con escalera, cascos y extintor"
            fill
            priority
            sizes="(max-width: 760px) 100vw, (max-width: 1240px) 100vw, 1240px"
          />

          <div className="school-board-copy">
            <p className="school-board-eyebrow">ESCUELA TÉCNICA PROCICATS5</p>
            <h1
              id="school-hero-title"
              className="school-board-title"
              aria-label="El conocimiento también necesita un lugar."
            >
              <ChalkLine text="El conocimiento" />
              <ChalkLine text="también necesita" startAt={15} />
              <ChalkLine text="un lugar." startAt={32} />
            </h1>
            <p className="school-board-description">
              Una escuela presencial para conectar la teoría con la práctica real en talleres y simuladores industriales.
            </p>
            <Link href="#ubicacion" className="school-board-cta">
              Conocer ubicación y apertura
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
