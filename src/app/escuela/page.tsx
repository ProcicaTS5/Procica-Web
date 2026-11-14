import type { Metadata } from "next";
import Image from "next/image";
import {
  BadgeCheck,
  Banknote,
  Building2,
  CreditCard,
  HeartPulse,
  Landmark,
  CalendarDays,
  UsersRound,
  ArrowUpRight,
  MapPin,
  Clock,
  Phone,
  Mail,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SchoolHero } from "@/components/school-hero";
import { SchoolCycleCalendar } from "@/components/school-cycle-calendar";
import { canonical } from "@/lib/site";
import { contact, school, mapEmbedUrl, mapLinkUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Nuestra Escuela Presencial | PROCICATS5",
  description:
    "Conoce el Curso Técnico en Urgencias Médicas de PROCICATS5: formación práctica, instructores certificados y experiencias vinculadas con Protección Civil Municipal.",
  alternates: { canonical: canonical("/escuela") },
};

const facilities = [
  {
    icon: Building2,
    accent: "amber",
    title: "Prácticas en Protección Civil Municipal",
    desc: "Durante el curso se realizarán prácticas en Protección Civil Municipal.",
  },
  {
    icon: UsersRound,
    accent: "blue",
    title: "Personal altamente capacitado y certificado",
    desc: "Acompañamiento de personal altamente capacitado y certificado a lo largo de la formación.",
  },
];

export default function EscuelaPage() {
  return (
    <>
      <SiteHeader />

      <main>
        <SchoolHero />

        <section className="school-facilities-section" aria-labelledby="school-facilities-title">
          <div className="school-facilities-copy">
            <div className="school-facilities-inner">
              <header className="school-facilities-heading">
                <p className="school-facilities-kicker">
                  <HeartPulse size={17} aria-hidden="true" /> Curso Técnico en Urgencias Médicas
                </p>
                <h2 id="school-facilities-title">
                  Formación para responder
                  <br />
                  con <span>preparación real.</span>
                </h2>
                <p>
                  Prepárate como Técnico en Urgencias Médicas con experiencias prácticas y acompañamiento de personal altamente capacitado y certificado.
                </p>
              </header>

              <div className="school-facility-grid">
                {facilities.map((facility) => {
                  const Icon = facility.icon;
                  return (
                    <article
                      key={facility.title}
                      className={`school-facility-card school-facility-card--${facility.accent}`}
                    >
                      <span className="school-facility-icon" aria-hidden="true">
                        <Icon size={27} strokeWidth={2.1} />
                      </span>
                      <div>
                        <h3>{facility.title}</h3>
                        <p>{facility.desc}</p>
                      </div>
                    </article>
                  );
                })}
                <article className="school-facility-card school-facility-card--green school-certification-feature" aria-labelledby="school-certification-title">
                  <span className="school-facility-icon" aria-hidden="true">
                    <BadgeCheck size={27} strokeWidth={2.1} />
                  </span>
                  <div className="school-certification-feature-main">
                    <h3 id="school-certification-title">Certificación ante CONOCER y la SEP</h3>
                    <p>Certificado ante el Consejo Nacional de Normalización y Certificación de Competencias Laborales y la Secretaría de Educación Pública.</p>
                    <div className="school-certification-feature-details">
                      <ul className="school-standard-list" aria-label="Estándares de competencia incluidos como complemento">
                        <li><span>EC0307.01</span><strong>Atención prehospitalaria de nivel básico</strong></li>
                        <li><span>EC0680</span><strong>Supervisión en seguridad industrial para líderes de equipos de trabajo</strong></li>
                      </ul>
                      <div className="school-certification-logos" aria-label="Logotipos institucionales">
                        <div className="school-certification-logo school-certification-logo--sep">
                          <span>Secretaría de Educación Pública</span>
                          <Image src="/images/escuela/logo-sep.png" alt="Educación · Secretaría de Educación Pública" width={665} height={175} />
                        </div>
                        <div className="school-certification-logo school-certification-logo--conocer">
                          <span>Competencias laborales</span>
                          <Image src="/images/escuela/logo-conocer.png" alt="CONOCER · Normalización y Certificación de Competencias Laborales" width={615} height={175} />
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </div>

          <figure className="school-facilities-image">
            <Image
              src="/images/escuela/tum-practica-atencion-prehospitalaria.png"
              alt="Instructor guía a estudiantes durante una práctica de atención prehospitalaria con maniquí de RCP"
              fill
              sizes="(max-width: 900px) 100vw, 36vw"
            />
            <figcaption>Imagen ilustrativa · práctica de atención prehospitalaria</figcaption>
          </figure>
        </section>

        <section className="school-learning-section" aria-labelledby="school-learning-model-title">
          <div className="container school-learning-shell">
            <div className="school-learning-copy">
              <span className="school-learning-badge"><Sparkles size={14} aria-hidden="true" /> MODELO VIVENCIAL</span>
              <h2 id="school-learning-model-title">Aprendizaje práctico <span>y técnico.</span></h2>
              <p>Nuestras sesiones presenciales permiten equivocarse y corregir en el simulador, no en la planta ni en una situación de emergencia real.</p>
              <div className="school-learning-ratios">
                <article className="school-learning-ratio school-learning-ratio--practice">
                  <strong>80%</strong><span>Práctica en<br />simulador</span>
                </article>
                <article className="school-learning-ratio school-learning-ratio--theory">
                  <strong>20%</strong><span>Fundamentación<br />técnica</span>
                </article>
              </div>
              <ul className="school-learning-benefits">
                <li><CheckCircle2 size={19} aria-hidden="true" /> Grupos reducidos para atención personalizada</li>
                <li><CheckCircle2 size={19} aria-hidden="true" /> Equipo de protección personal incluido</li>
                <li><CheckCircle2 size={19} aria-hidden="true" /> Constancias con formato DC-3 STPS</li>
              </ul>
            </div>

            <aside className="school-learning-finance" aria-labelledby="school-tuition-title">
              <div className="school-tuition-hero">
                <CreditCard size={38} strokeWidth={1.7} aria-hidden="true" />
                <div><p>COLEGIATURA</p><h2 id="school-tuition-title">Mensualidad</h2><strong>$1,500.00</strong></div>
              </div>
              <div className="school-payment-deadline">
                <CalendarDays size={23} aria-hidden="true" />
                <div><span>Días de pago</span><strong>5 días naturales a partir del 28 de cada mes</strong></div>
              </div>
              <div className="school-payment-methods">
                <span>Métodos de pago</span>
                <ul>
                  <li><Banknote size={19} aria-hidden="true" />Efectivo</li>
                  <li><Landmark size={19} aria-hidden="true" />Transferencia</li>
                  <li><CreditCard size={19} aria-hidden="true" />Terminal bancaria</li>
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <div className="container section school-page-content">
        <SchoolCycleCalendar />

        {/* Ubicación y mapa con Señalética Industrial */}
        <section className="school-location" id="ubicacion" aria-labelledby="school-location-title">
          <div className="school-location-info">
            <p className="eyebrow">UBICACIÓN & SEDE</p>
            <h2 id="school-location-title">
              ¿Dónde
              <br />
              <span>encontrarnos?</span>
            </h2>
            <p className="school-location-lead">
              Visítanos para conocer nuestras aulas y simuladores técnicos.
            </p>

            <div className="home-cta-contact-list school-location-contact-list">
              <a href={mapLinkUrl(school.mapQuery)} target="_blank" rel="noreferrer">
                <span className="home-cta-sign home-cta-sign--location">
                  <MapPin aria-hidden="true" />
                </span>
                <span>
                  <small>DIRECCIÓN</small>
                  {school.address}, {school.city}
                </span>
                <ArrowUpRight aria-hidden="true" />
              </a>

              <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">
                <span className="home-cta-sign home-cta-sign--whatsapp">
                  <Phone aria-hidden="true" />
                </span>
                <span>
                  <small>WHATSAPP</small>
                  {contact.whatsappLabel}
                </span>
                <ArrowUpRight aria-hidden="true" />
              </a>

              <a href={`mailto:${contact.email}`}>
                <span className="home-cta-sign home-cta-sign--email">
                  <Mail aria-hidden="true" />
                </span>
                <span>
                  <small>CORREO</small>
                  {contact.email}
                </span>
                <ArrowUpRight aria-hidden="true" />
              </a>

              <div className="school-location-schedule">
                <span className="home-cta-sign" aria-hidden="true"><Clock /></span>
                <span><small>HORARIO DE ATENCIÓN</small>{school.schedule}</span>
              </div>
            </div>
          </div>

          <div className="school-map">
            <iframe
              title={`Mapa de ubicación de ${school.name}`}
              src={mapEmbedUrl(school.mapQuery)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>

        </div>
      </main>

      <SiteFooter />
    </>
  );
}
