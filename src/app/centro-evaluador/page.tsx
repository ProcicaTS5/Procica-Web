import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  CheckCircle2,
  FileCheck2,
  ShieldCheck,
  Users,
  GraduationCap,
  ArrowRight,
  ArrowUpRight,
  HelpCircle,
  Phone,
  Mail,
  Zap,
  HardHat,
  Flame,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Centro Evaluador de Competencias Laborales | PROCICATS5",
  description:
    "Centro Evaluador acreditado para la evaluación y certificación de competencias laborales en seguridad industrial, formación técnica y estándares de desempeño.",
  alternates: { canonical: canonical("/centro-evaluador") },
};

const standards = [
  {
    code: "EC0217.01",
    title: "Impartición de cursos de formación del capital humano",
    category: "Formación de Instructores",
    icon: GraduationCap,
    desc: "Certifica a instructores internos y capacitadores en la planeación, conducción y evaluación de sesiones de aprendizaje de alto impacto.",
    duration: "Diagnóstico + 16 hrs de alineación",
  },
  {
    code: "EC0680",
    title: "Supervisión de seguridad industrial en centros de trabajo",
    category: "Seguridad Industrial / EHS",
    icon: ShieldCheck,
    desc: "Aval de competencias para supervisores, inspectores y coordinadores responsables de vigilar el cumplimiento de la normatividad laboral.",
    duration: "Diagnóstico + 20 hrs de alineación",
  },
  {
    code: "EC0110.01",
    title: "Seguridad en la ejecución de trabajos en alturas",
    category: "Trabajos de Alto Riesgo",
    icon: HardHat,
    desc: "Evaluación rigurosa sobre selección, uso, inspección de arneses, líneas de vida y procedimientos seguros contra caídas (NOM-009-STPS).",
    duration: "Diagnóstico + 12 hrs de alineación",
  },
  {
    code: "EC0009",
    title: "Mantenimiento electromecánico industrial con seguridad",
    category: "Mantenimiento Técnico",
    icon: Zap,
    desc: "Certificación práctica para técnicos en diagnóstico de fallas, mantenimiento y aplicación estricta de protocolos de energía cero (LOTO).",
    duration: "Diagnóstico + 24 hrs de alineación",
  },
  {
    code: "EC-INC01",
    title: "Prevención y combate de incendios en centros de trabajo",
    category: "Protección Civil y Emergencias",
    icon: Flame,
    desc: "Acredita destrezas en inspección de extintores, química del fuego, respuesta ante conatos de incendio y evacuación de cuadrillas.",
    duration: "Diagnóstico + 12 hrs de alineación",
  },
  {
    code: "EC-OP02",
    title: "Operación segura de montacargas y maquinaria pesada",
    category: "Operación de Maquinaria",
    icon: Award,
    desc: "Demostración de destreza operativa, inspección preoperacional (check-list) y maniobras con carga bajo estándares de seguridad internacional.",
    duration: "Diagnóstico + 16 hrs de alineación",
  },
];

const steps = [
  {
    step: "01",
    title: "Evaluación Diagnóstica",
    desc: "Prueba diagnóstica inicial sin costo para identificar el nivel actual de conocimientos y determinar si el candidato requiere alineación previa.",
  },
  {
    step: "02",
    title: "Alineación al Estándar",
    desc: "Taller de preparación enfocado 100% en los criterios, reactivos y evidencias requeridas por el estándar de competencia.",
  },
  {
    step: "03",
    title: "Jornada de Evaluación",
    desc: "Aplicación de instrumentos de evaluación en situaciones reales o simuladas en campo: prueba teórica, desempeño práctico y producto documental.",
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
      <div className="preview-bar">
        PROPUESTA VISUAL{" "}
        <span>
          Centro Evaluador PROCICATS5 · Certificación de Competencias Laborales
        </span>
      </div>

      <SiteHeader />

      <main className="container section">
        {/* Breadcrumb */}
        <div className="breadcrumbs">
          <Link href="/">Inicio</Link>
          <span>/</span>
          <span>Centro Evaluador</span>
        </div>

        {/* Hero Section */}
        <div className="section-heading" style={{ marginBottom: "48px" }}>
          <div>
            <p className="eyebrow">EVALUACIÓN Y CERTIFICACIÓN OFICIAL</p>
            <h1 className="catalog-title">
              Centro Evaluador
              <br />
              <span>Acreditado.</span>
            </h1>
          </div>
          <p>
            Acreditamos los conocimientos, destrezas y desempeños reales de tus
            colaboradores, otorgando certidumbre técnica y validez oficial a tu
            capital humano.
          </p>
        </div>

        {/* Highlight Banner */}
        <div
          style={{
            background: "linear-gradient(135deg, rgba(20,63,186,0.3) 0%, rgba(12,20,36,0.8) 100%)",
            border: "1px solid rgba(43,92,219,0.35)",
            borderRadius: "8px",
            padding: "36px",
            marginBottom: "60px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "28px",
            alignItems: "center",
          }}
        >
          <div>
            <span
              style={{
                fontSize: "10px",
                fontWeight: "800",
                letterSpacing: "1.5px",
                color: "var(--orange)",
                textTransform: "uppercase",
              }}
            >
              MÁS ALLÁ DE UNA CONSTANCIA
            </span>
            <h2
              style={{
                fontSize: "24px",
                fontWeight: "800",
                color: "#ffffff",
                marginTop: "8px",
                letterSpacing: "-0.5px",
              }}
            >
              Validez formal para tu empresa y tus colaboradores.
            </h2>
            <p
              style={{
                fontSize: "13px",
                color: "var(--muted)",
                lineHeight: "1.8",
                marginTop: "12px",
              }}
            >
              Un proceso de evaluación riguroso donde el trabajador demuestra que
              sabe hacer el trabajo con seguridad, apego a la norma y calidad en
              la ejecución.
            </p>
          </div>

          <div style={{ display: "grid", gap: "14px" }}>
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <CheckCircle2 color="#22c55e" size={20} />
              <span style={{ fontSize: "13px", color: "#f1f5f9" }}>
                Validez oficial en toda la República Mexicana
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <CheckCircle2 color="#22c55e" size={20} />
              <span style={{ fontSize: "13px", color: "#f1f5f9" }}>
                Cumplimiento de auditorías IATF 16949, ISO 45001 y STPS
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <CheckCircle2 color="#22c55e" size={20} />
              <span style={{ fontSize: "13px", color: "#f1f5f9" }}>
                Evaluadores certificados con amplia trayectoria industrial
              </span>
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <CheckCircle2 color="#22c55e" size={20} />
              <span style={{ fontSize: "13px", color: "#f1f5f9" }}>
                Aplicación en tus instalaciones o en nuestras sedes
              </span>
            </div>
          </div>
        </div>

        {/* Estándares de Competencia Grid */}
        <div style={{ marginBottom: "70px" }}>
          <div style={{ marginBottom: "32px" }}>
            <p className="eyebrow">PORTAFOLIO DE EVALUACIÓN</p>
            <h2 style={{ fontSize: "28px", fontWeight: "800", letterSpacing: "-0.8px" }}>
              Estándares de Competencia <span>destacados.</span>
            </h2>
            <p style={{ color: "var(--muted)", fontSize: "14px", marginTop: "8px" }}>
              Contamos con esquemas de evaluación en seguridad industrial,
              mantenimiento técnico y formación de instructores:
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: "24px",
            }}
          >
            {standards.map((std) => {
              const IconComp = std.icon;
              return (
                <div
                  key={std.code}
                  style={{
                    background: "rgba(13, 22, 40, 0.75)",
                    border: "1px solid var(--line)",
                    borderRadius: "8px",
                    padding: "28px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "20px",
                    transition: "transform 0.2s, border-color 0.2s, box-shadow 0.2s",
                  }}
                  className="area-card"
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "16px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: "800",
                          color: "var(--blue)",
                          letterSpacing: "1px",
                        }}
                      >
                        {std.code}
                      </span>
                      <span
                        style={{
                          fontSize: "9px",
                          fontWeight: "700",
                          background: "rgba(255,255,255,0.06)",
                          padding: "3px 8px",
                          borderRadius: "999px",
                          color: "#94a3b8",
                        }}
                      >
                        {std.category}
                      </span>
                    </div>

                    <div style={{ display: "flex", gap: "14px", alignItems: "start" }}>
                      <div
                        style={{
                          background: "rgba(43,92,219,0.15)",
                          padding: "10px",
                          borderRadius: "8px",
                          color: "var(--blue)",
                          flexShrink: 0,
                        }}
                      >
                        <IconComp size={24} />
                      </div>
                      <h3
                        style={{
                          fontSize: "16px",
                          fontWeight: "800",
                          color: "#ffffff",
                          lineHeight: "1.3",
                        }}
                      >
                        {std.title}
                      </h3>
                    </div>

                    <p
                      style={{
                        fontSize: "12px",
                        color: "var(--muted)",
                        lineHeight: "1.7",
                        marginTop: "14px",
                      }}
                    >
                      {std.desc}
                    </p>
                  </div>

                  <div
                    style={{
                      borderTop: "1px solid var(--line)",
                      paddingTop: "14px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      fontSize: "10px",
                      color: "#94a3b8",
                    }}
                  >
                    <span>{std.duration}</span>
                    <a
                      href="#contacto"
                      style={{
                        color: "var(--blue)",
                        fontWeight: "700",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      Solicitar temario <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Proceso de Certificación en 4 Pasos */}
        <div style={{ marginBottom: "80px" }}>
          <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto 45px" }}>
            <p className="eyebrow">PASO A PASO</p>
            <h2 style={{ fontSize: "28px", fontWeight: "800", letterSpacing: "-0.8px" }}>
              ¿Cómo certificarse con nosotros?
            </h2>
            <p style={{ color: "var(--muted)", fontSize: "14px", marginTop: "8px" }}>
              Un proceso transparente, ágil y enfocado en el crecimiento profesional
              de cada participante.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "20px",
            }}
          >
            {steps.map((st) => (
              <div
                key={st.step}
                style={{
                  background: "rgba(13, 22, 40, 0.75)",
                  border: "1px solid var(--line)",
                  borderRadius: "8px",
                  padding: "28px 24px",
                  position: "relative",
                }}
              >
                <span
                  style={{
                    fontSize: "32px",
                    fontWeight: "900",
                    color: "rgba(43,92,219,0.3)",
                    display: "block",
                    lineHeight: "1",
                    marginBottom: "12px",
                  }}
                >
                  {st.step}
                </span>
                <strong
                  style={{
                    fontSize: "16px",
                    fontWeight: "800",
                    color: "#ffffff",
                    display: "block",
                    marginBottom: "8px",
                  }}
                >
                  {st.title}
                </strong>
                <p style={{ fontSize: "12px", color: "var(--muted)", lineHeight: "1.7" }}>
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Sección de Contacto Directo */}
        <section className="contact-section" id="contacto">
          <div>
            <p className="eyebrow">CERTIFICA A TU EQUIPO</p>
            <h2>
              Comienza hoy tu proceso
              <br />
              <span>de evaluación.</span>
            </h2>
            <p>
              Ponte en contacto con nuestro equipo de evaluadores para resolver dudas,
              solicitar diagnósticos para tu personal o armar un plan de certificación
              empresarial a la medida.
            </p>
          </div>

          <div className="contact-card">
            <h3>Atención para Centros de Trabajo</h3>
            <p>Información y citas para diagnósticos grupales e individuales.</p>

            <a
              className="contact-row"
              href="https://wa.me/522227091535?text=Hola,%20me%20interesa%20información%20sobre%20el%20Centro%20Evaluador%20de%20PROCICATS5"
              target="_blank"
              rel="noreferrer"
            >
              <Phone />
              <span>
                <small>WHATSAPP DIRECTO</small>222 709 1535
              </span>
              <ArrowUpRight />
            </a>

            <a
              className="contact-row"
              href="mailto:julio.tapia@procicats5.com.mx?subject=Consulta%20Centro%20Evaluador"
            >
              <Mail />
              <span>
                <small>CORREO ELECTRÓNICO</small>julio.tapia@procicats5.com.mx
              </span>
              <ArrowUpRight />
            </a>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

