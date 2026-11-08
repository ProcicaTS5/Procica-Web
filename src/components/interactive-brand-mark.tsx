"use client";

import { useState, useCallback, type CSSProperties } from "react";
import { ShieldCheck, Target, Award } from "lucide-react";
import { ShieldMark } from "./shield-mark";

export const brandColors = {
  azul: {
    key: "azul",
    label: "Misión",
    pillar: "Protección y Competencia",
    title: "Capacitar para proteger y transformar vidas.",
    text: "Nuestra misión es elevar los estándares de seguridad y competencia técnica en la industria a través de formación práctica, humana y rigurosamente apegada a la normatividad laboral, asegurando que cada trabajador regrese sano y salvo con su familia.",
    color: "#2563eb",
    colorGlow: "rgba(37, 99, 235, 0.85)",
    asset: "blue",
    icon: ShieldCheck,
  },
  rojo: {
    key: "rojo",
    label: "Visión",
    pillar: "Acción y Liderazgo",
    title: "Liderar el futuro de la seguridad industrial.",
    text: "Nuestra visión es consolidarnos como el centro de formación técnica y evaluación de competencias de mayor confianza y excelencia en México, reconocidos por fomentar una cultura de cero accidentes e impulsar la productividad de empresas líderes.",
    color: "#ef4444",
    colorGlow: "rgba(239, 68, 68, 0.85)",
    asset: "red",
    icon: Target,
  },
  naranja: {
    key: "naranja",
    label: "Valores",
    pillar: "Prevención e Integridad",
    title: "Compromiso, prevención y excelencia humana.",
    text: "Nuestros valores son la prevención proactiva, la empatía con el trabajador, la honestidad operativa y la mejora continua: principios que respaldan cada curso, evaluación y práctica en campo.",
    color: "#f97316",
    colorGlow: "rgba(249, 115, 22, 0.85)",
    asset: "orange",
    icon: Award,
  },
} as const;

export type BrandColor = keyof typeof brandColors;

export function InteractiveBrandMark() {
  const [selected, setSelected] = useState<BrandColor | null>(null);

  const active = selected ? brandColors[selected] : null;
  const IconComp = active ? active.icon : null;

  const handleSelect = useCallback((color: BrandColor) => {
    setSelected((prev) => (prev === color ? null : color));
  }, []);

  return (
    <div
      className="brand-showcase-container"
      style={
        active
          ? ({
              "--brand-accent": active.color,
              "--brand-glow": active.colorGlow,
            } as CSSProperties)
          : ({
              "--brand-accent": "rgba(255, 255, 255, 0.2)",
              "--brand-glow": "rgba(43, 102, 245, 0.2)",
            } as CSSProperties)
      }
    >
      {/* Escudo SVG interactivo centrado con geometría perfecta */}
      <div className="brand-interactive-stage">
        <svg
          className="brand-interactive-mark-large"
          viewBox="0 0 504 530"
          role="img"
          aria-label="Escudo PROCICA TS5 interactivo"
        >
          {/* 1. Escudo vectorial simétrico (el color activo se ilumina al hacer clic) */}
          <ShieldMark
            active={selected}
            onSelect={(p) => handleSelect(p as BrandColor)}
          />

          {/* 3. Tipografía vectorizada nítida PROCICA —— TS5 —— */}
          <g className="brand-shield-wordmark">
            <text
              x="252"
              y="445"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="38"
              fontWeight="900"
              letterSpacing="2.5"
            >
              PROCICA
            </text>

            <g>
              <line
                x1="116"
                y1="478"
                x2="204"
                y2="478"
                stroke="var(--red)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <text
                x="252"
                y="486"
                textAnchor="middle"
                fill="var(--red)"
                fontSize="22"
                fontWeight="900"
                letterSpacing="3"
              >
                TS5
              </text>
              <line
                x1="300"
                y1="478"
                x2="388"
                y2="478"
                stroke="var(--red)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </g>
          </g>

        </svg>

        <span className="brand-stage-hint">
          {selected
            ? "Haz clic en otro color para cambiar o en el mismo para ver el escudo normal"
            : "Haz clic sobre el color azul (misión), rojo (visión) o naranja (valores) para activarlo"}
        </span>
      </div>

      {/* Tarjeta de detalle */}
      {active && IconComp ? (
        <div className="brand-detail-card" aria-live="polite">
          <div className="brand-detail-header">
            <div
              className="brand-detail-badge"
              style={{
                backgroundColor: `${active.color}20`,
                borderColor: active.color,
                color: active.color,
              }}
            >
              <IconComp size={18} />
              <strong>{active.label}</strong>
            </div>
            <span className="brand-detail-pillar">
              {active.pillar} · PROCICATS5
            </span>
          </div>

          <h3 className="brand-detail-title">{active.title}</h3>
          <p className="brand-detail-text">{active.text}</p>
        </div>
      ) : (
        <div className="brand-detail-card brand-detail-card-neutral" aria-live="polite">
          <div className="brand-detail-header">
            <div
              className="brand-detail-badge"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                borderColor: "rgba(255, 255, 255, 0.16)",
                color: "#cbd5e1",
              }}
            >
              <strong>Identidad Institucional</strong>
            </div>
            <span className="brand-detail-pillar">PROCICATS5</span>
          </div>

          <h3 className="brand-detail-title">Misión · Visión · Valores</h3>
          <p className="brand-detail-text">
            El escudo encarna nuestros tres pilares fundamentales. Haz clic en el borde <strong>Azul</strong> (Misión), <strong>Rojo</strong> (Visión) o <strong>Naranja</strong> (Valores) para explorar cada uno.
          </p>
        </div>
      )}
    </div>
  );
}
