"use client";

import { useState, useEffect, useCallback, useRef, type CSSProperties } from "react";
import { ShieldCheck, Target, Award, Sparkles, Play, Pause } from "lucide-react";
import { ShieldMark, type ShieldPiece } from "./shield-mark";

export const brandColors = {
  azul: {
    key: "azul" as const,
    label: "Misión",
    location: "Arco superior",
    pillar: "Protección y Competencia",
    title: "Capacitar para proteger y transformar vidas.",
    text: "Nuestra misión es elevar los estándares de seguridad y competencia técnica en la industria a través de formación práctica, humana y rigurosamente apegada a la normatividad laboral, asegurando que cada trabajador regrese sano y salvo con su familia.",
    highlight: "Formación práctica · Normativa STPS · Cero accidentes",
    color: "#1d72fe",
    colorGlow: "rgba(29, 114, 254, 0.45)",
    borderColor: "rgba(29, 114, 254, 0.6)",
    bgActive: "rgba(29, 114, 254, 0.08)",
    icon: ShieldCheck,
  },
  naranja: {
    key: "naranja" as const,
    label: "Valores",
    location: "Costado izquierdo",
    pillar: "Prevención e Integridad",
    title: "Compromiso, prevención y excelencia humana.",
    text: "Nuestros valores son la prevención proactiva, la empatía con el trabajador, la honestidad operativa y la mejora continua: principios que respaldan cada curso, evaluación y práctica en campo.",
    highlight: "Prevención proactiva · Honestidad · Mejora continua",
    color: "#ff7a00",
    colorGlow: "rgba(255, 122, 0, 0.45)",
    borderColor: "rgba(255, 122, 0, 0.6)",
    bgActive: "rgba(255, 122, 0, 0.08)",
    icon: Award,
  },
  rojo: {
    key: "rojo" as const,
    label: "Visión",
    location: "Costado derecho",
    pillar: "Acción y Liderazgo",
    title: "Liderar el futuro de la seguridad industrial.",
    text: "Nuestra visión es consolidarnos como el centro de formación técnica y evaluación de competencias de mayor confianza y excelencia en México, reconocidos por fomentar una cultura de cero accidentes e impulsar la productividad de empresas líderes.",
    highlight: "Liderazgo técnico · Confianza industrial · Excelencia",
    color: "#ef233c",
    colorGlow: "rgba(239, 35, 60, 0.45)",
    borderColor: "rgba(239, 35, 60, 0.6)",
    bgActive: "rgba(239, 35, 60, 0.08)",
    icon: Target,
  },
} as const;

export type BrandColor = keyof typeof brandColors;

const CYCLE_ORDER: BrandColor[] = ["azul", "naranja", "rojo"];
const CYCLE_INTERVAL_MS = 3600;

export function InteractiveBrandMark() {
  const [selected, setSelected] = useState<BrandColor>("azul");
  const [isPaused, setIsPaused] = useState(false);
  const pauseTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Bucle automático que enciende cada color en secuencia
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

  // Selección manual (al hacer clic en pieza o tarjeta)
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

  const togglePause = useCallback(() => {
    if (pauseTimerRef.current) {
      clearTimeout(pauseTimerRef.current);
    }
    setIsPaused((prev) => !prev);
  }, []);

  return (
    <div className="brand-showcase-container">
      {/* Columna Izquierda: Escudo en tamaño grande */}
      <div
        className="brand-interactive-stage"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <svg
          className="brand-interactive-mark-large"
          viewBox="-10 -10 524 535"
          role="img"
          aria-label="Escudo PROCICA TS5 interactivo"
        >
          {/* 1. Escudo vectorial con animación de escala e iluminación */}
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

        {/* Indicador sutil de bucle interactivo */}
        <div className="brand-stage-hint">
          <button
            type="button"
            className="brand-cycle-pill"
            onClick={togglePause}
            aria-label={isPaused ? "Reanudar bucle automático" : "Pausar bucle automático"}
            title={isPaused ? "Clic para reanudar bucle" : "Clic para pausar bucle"}
          >
            {isPaused ? <Play size={12} /> : <Pause size={12} />}
            <span
              className="brand-cycle-dot"
              style={{
                backgroundColor: brandColors[selected].color,
                animationPlayState: isPaused ? "paused" : "running",
              }}
            />
            <span>
              {isPaused ? "Bucle pausado" : `Ciclo en: ${brandColors[selected].label}`}
            </span>
          </button>
        </div>
      </div>

      {/* Columna Derecha: Tarjetas reactivas de cada color */}
      <div
        className="brand-reactive-panel"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="brand-panel-header">
          <span className="brand-panel-kicker">SIMBOLOGÍA & IDENTIDAD</span>
          <h3 className="brand-panel-title">
            Los 3 pilares del <span>escudo</span>
          </h3>
          <p className="brand-panel-subtitle">
            Cada color del escudo representa un fundamento de nuestra organización. Haz clic o pasa el cursor para pausar e interactuar:
          </p>
        </div>

        <div className="brand-reactive-cards" role="list">
          {CYCLE_ORDER.map((key) => {
            const item = brandColors[key];
            const isSelected = selected === key;
            const Icon = item.icon;

            return (
              <div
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
                className={`brand-color-card brand-color-card-${key} ${
                  isSelected ? "is-selected" : "is-dimmed"
                }`}
                style={
                  {
                    "--piece-color": item.color,
                    "--piece-glow": item.colorGlow,
                    "--piece-border": item.borderColor,
                    "--piece-bg": item.bgActive,
                  } as CSSProperties
                }
              >
                <div className="brand-color-card-bar" />

                <div className="brand-color-card-content">
                  <div className="brand-color-card-header">
                    <div className="brand-color-card-badge">
                      <Icon size={16} />
                      <strong>{item.label}</strong>
                      <span className="brand-color-chip">{item.key.toUpperCase()}</span>
                    </div>
                    <span className="brand-color-card-location">{item.location}</span>
                  </div>

                  <h4 className="brand-color-card-title">{item.title}</h4>
                  <p className="brand-color-card-text">{item.text}</p>

                  <div className="brand-color-card-footer">
                    <span className="brand-color-highlight">
                      <Sparkles size={13} />
                      {item.highlight}
                    </span>
                    <span className="brand-color-action-hint">
                      {isSelected ? "Activo" : "Seleccionar"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
