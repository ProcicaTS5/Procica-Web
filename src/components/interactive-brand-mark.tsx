"use client";

import { useState, useEffect, useCallback, useRef, type CSSProperties } from "react";
import { ShieldMark, type ShieldPiece } from "./shield-mark";

export const brandColors = {
  azul: {
    key: "azul" as const,
    label: "MISIÓN",
    text: "Nuestra misión es elevar los estándares de seguridad y competencia técnica en la industria a través de formación práctica, humana y rigurosamente apegada a la normatividad laboral, asegurando que cada trabajador regrese sano y salvo con su familia.",
    color: "#1d72fe",
    colorGlow: "rgba(29, 114, 254, 0.45)",
  },
  rojo: {
    key: "rojo" as const,
    label: "VISIÓN",
    text: "Nuestra visión es consolidarnos como el centro de formación técnica y evaluación de competencias de mayor confianza y excelencia en México, reconocidos por fomentar una cultura de cero accidentes e impulsar la productividad de empresas líderes.",
    color: "#ef233c",
    colorGlow: "rgba(239, 35, 60, 0.45)",
  },
  naranja: {
    key: "naranja" as const,
    label: "VALORES",
    text: "Nuestros valores son la prevención proactiva, la empatía con el trabajador, la honestidad operativa y la mejora continua: principios que respaldan cada curso, evaluación y práctica en campo.",
    color: "#ff7a00",
    colorGlow: "rgba(255, 122, 0, 0.45)",
  },
} as const;

export type BrandColor = keyof typeof brandColors;

// En sentido del reloj (arriba: azul -> derecha: rojo -> izquierda: naranja)
const CYCLE_ORDER: BrandColor[] = ["azul", "rojo", "naranja"];
const CYCLE_INTERVAL_MS = 3800;

export function InteractiveBrandMark({
  onColorChange,
}: {
  onColorChange?: (color: BrandColor) => void;
} = {}) {
  const [selected, setSelected] = useState<BrandColor>("azul");
  const [isPaused, setIsPaused] = useState(false);
  const pauseTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Notificar cambio de color activo al contenedor padre
  useEffect(() => {
    onColorChange?.(selected);
  }, [selected, onColorChange]);

  // Bucle automático en sentido del reloj (Azul -> Rojo -> Naranja -> Azul...)
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setSelected((prev) => {
        const nextIdx = (CYCLE_ORDER.indexOf(prev) + 1) % CYCLE_ORDER.length;
        return CYCLE_ORDER[nextIdx];
      });
    }, CYCLE_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [isPaused]);

  // Selección manual por clic en pieza o título
  const handleSelect = useCallback((color: BrandColor) => {
    setSelected(color);
    setIsPaused(true);

    if (pauseTimerRef.current) {
      clearTimeout(pauseTimerRef.current);
    }
    // Reanudar el ciclo automático tras 7 segundos de inactividad
    pauseTimerRef.current = setTimeout(() => {
      setIsPaused(false);
    }, 7000);
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsPaused(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (pauseTimerRef.current) {
      clearTimeout(pauseTimerRef.current);
    }
    setIsPaused(false);
  }, []);

  return (
    <div className="brand-showcase-container">
      {/* Columna Izquierda: Escudo en tamaño grande (sin botones debajo) */}
      <div
        className="brand-interactive-stage"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <svg
          className="brand-interactive-mark-large"
          viewBox="0 0 504 530"
          role="img"
          aria-label="Escudo PROCICA TS5 interactivo"
        >
          {/* 1. Escudo vectorial simétrico definido */}
          <ShieldMark
            active={selected}
            onSelect={(p: ShieldPiece) => handleSelect(p as BrandColor)}
          />

          {/* 2. Tipografía vectorizada PROCICA —— TS5 —— */}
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
                stroke="var(--red, #ef233c)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <text
                x="252"
                y="486"
                textAnchor="middle"
                fill="var(--red, #ef233c)"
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
                stroke="var(--red, #ef233c)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </g>
          </g>
        </svg>
      </div>

      {/* Columna Derecha: Únicamente Misión, Visión y Valores (Título y texto) */}
      <div
        className="brand-reactive-panel"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="brand-pillars-list" role="list">
          {CYCLE_ORDER.map((key) => {
            const item = brandColors[key];
            const isSelected = selected === key;

            return (
              <article
                key={key}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onClick={() => handleSelect(key)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelect(key);
                  }
                }}
                className={`brand-pillar-card ${isSelected ? "is-active" : "is-inactive"}`}
                style={
                  {
                    "--pillar-color": item.color,
                    "--pillar-glow": item.colorGlow,
                  } as CSSProperties
                }
              >
                {/* Franja vertical izquierda en su respectivo color */}
                <div className="brand-pillar-bar" />
                <div className="brand-pillar-body">
                  <h3 className="brand-pillar-title">{item.label}</h3>
                  <p className="brand-pillar-text">{item.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
