import Link from "next/link";
import {
  ArrowUpRight,
  ArrowUp,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";
import { ShieldMark } from "./shield-mark";
import { contact, school, mapLinkUrl } from "@/lib/contact";

export function SiteFooter() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        {/* Brand & Call to Action Top Band */}
        <div className="footer-brand-band">
          <div className="footer-brand-info">
            <Link className="wordmark footer-logo" href="/" aria-label="PROCICA TS5, volver al inicio">
              <svg className="brand-symbol" viewBox="0 0 504 430" aria-hidden="true">
                <ShieldMark />
              </svg>
              <div className="wordmark-text">
                <span className="wordmark-brand">PROCICA</span>
                <span className="wordmark-sub">
                  <span className="wordmark-line" />
                  <span className="wordmark-ts5">TS5</span>
                  <span className="wordmark-line" />
                </span>
              </div>
            </Link>
          </div>

          <div className="footer-cta-buttons">
            <Link className="footer-btn-primary" href="/contacto">
              <span>Cotizar Capacitación</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link className="footer-btn-secondary" href="/capacitaciones">
              <span>Ver Catálogo</span>
            </Link>
          </div>
        </div>

        {/* Multi-column Navigation Grid */}
        <div className="footer-grid">
          {/* Column 1: Cursos Normativos (4 cursos + enlace general) */}
          <div className="footer-col">
            <h4 className="footer-col-title">Cursos Normativos</h4>
            <ul className="footer-links-list">
              <li>
                <Link href="/capacitaciones">NOM-009 · Trabajos en Altura</Link>
              </li>
              <li>
                <Link href="/capacitaciones">NOM-017 · Equipo de Protección Personal</Link>
              </li>
              <li>
                <Link href="/capacitaciones">NOM-027 · Corte y Soldadura</Link>
              </li>
              <li>
                <Link href="/capacitaciones">NOM-029 · Mantenimiento Eléctrico</Link>
              </li>
              <li>
                <Link className="footer-link-highlight" href="/capacitaciones">
                  Ver todos los cursos normativos <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Brigadas y Emergencias (4 cursos + enlace general) */}
          <div className="footer-col">
            <h4 className="footer-col-title">Brigadas & Emergencias</h4>
            <ul className="footer-links-list">
              <li>
                <Link href="/capacitaciones">Primeros Auxilios Industriales</Link>
              </li>
              <li>
                <Link href="/capacitaciones">Formación de Brigadas</Link>
              </li>
              <li>
                <Link href="/capacitaciones">Brigadas Multifuncionales</Link>
              </li>
              <li>
                <Link href="/capacitaciones">Manejo de Extintores</Link>
              </li>
              <li>
                <Link className="footer-link-highlight" href="/capacitaciones#paquetes">
                  Paquetes para brigadas en planta <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Institucional & Escuela */}
          <div className="footer-col">
            <h4 className="footer-col-title">PROCICATS5</h4>
            <ul className="footer-links-list">
              <li>
                <Link href="/nosotros">Nosotros · Misión y Valores</Link>
              </li>
              <li>
                <Link href="/escuela">Nuestra Escuela Técnica</Link>
              </li>
              <li>
                <Link href="/centro-evaluador">Centro Evaluador de Competencias</Link>
              </li>
              <li>
                <Link href="/experiencia">Experiencia en Campo</Link>
              </li>
              <li>
                <Link href="/escuela#ubicacion">Ubicación y Sede de Entrenamiento</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contacto Directo */}
          <div className="footer-col">
            <h4 className="footer-col-title">Contacto Directo</h4>
            <div className="footer-contact-card">
              <div className="footer-contact-item">
                <Mail size={16} aria-hidden="true" />
                <div>
                  <small>Correo Institucional</small>
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </div>
              </div>

              <div className="footer-contact-item">
                <MapPin size={16} aria-hidden="true" />
                <div>
                  <small>Sede & Aulas</small>
                  <a
                    href={mapLinkUrl(school.mapQuery)}
                    target="_blank"
                    rel="noreferrer"
                    title="Ver en Google Maps"
                  >
                    {school.fullAddress}
                  </a>
                </div>
              </div>

              <div className="footer-contact-item">
                <Clock size={16} aria-hidden="true" />
                <div>
                  <small>Horario de Atención</small>
                  <span>{school.schedule}</span>
                </div>
              </div>

              <div className="footer-contact-item">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                <div>
                  <small>Facebook</small>
                  <a
                    href={contact.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Visitar página oficial de Facebook de Procica TS5"
                  >
                    Procica TS5
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar with Copyright & Back to Top */}
      <div className="footer-bottom-bar">
        <div className="container footer-bottom-content">
          <span>
            © {new Date().getFullYear()} PROCICATS5 · Capacitación y Certificación Industrial S.A. de C.V. Todos los derechos reservados.
          </span>
          <span className="footer-disclaimer">
            Constancias de Habilidades Laborales con formato oficial DC-3 ante la Secretaría del Trabajo y Previsión Social (STPS).
          </span>
          <a href="#inicio" className="footer-back-to-top" aria-label="Volver al inicio de la página">
            <span>Volver arriba</span>
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
