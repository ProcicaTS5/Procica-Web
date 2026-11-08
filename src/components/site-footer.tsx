import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <Link className="footer-brand" href="/" aria-label="PROCICA TS5, volver al inicio">
          <span className="wordmark-brand">PROCICA</span>
          <span className="wordmark-sub">
            <span className="wordmark-line" />
            <span className="wordmark-ts5">TS5</span>
            <span className="wordmark-line" />
          </span>
        </Link>
        <p>
          Más preparación.
          <br />
          Más posibilidades.
        </p>
        <a href="#inicio">
          Volver al inicio <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} PROCICATS5 · Capacitación y Certificación Industrial
        </span>
        <div style={{ display: "flex", gap: "18px", flexWrap: "wrap" }}>
          <Link href="/nosotros">Nosotros</Link>
          <Link href="/experiencia">Experiencia</Link>
          <Link href="/cursos">Capacitaciones</Link>
          <Link href="/centro-evaluador">Centro Evaluador</Link>
          <Link href="/escuela">Nuestra Escuela</Link>
          <Link href="/contacto">Contacto</Link>
        </div>
      </div>
    </footer>
  );
}

