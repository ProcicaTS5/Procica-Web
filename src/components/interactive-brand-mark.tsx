"use client";

import { useEffect, useState, useCallback, type CSSProperties } from "react";
import { ShieldCheck, Target, Award } from "lucide-react";

export const brandColors = {
  azul: {
    key: "azul",
    label: "Misión",
    pillar: "Protección y Competencia",
    title: "Capacitar para proteger y transformar vidas.",
    text: "Nuestra misión es elevar los estándares de seguridad y competencia técnica en la industria a través de formación práctica, humana y rigurosamente apegada a la normatividad laboral, asegurando que cada trabajador regrese sano y salvo con su familia.",
    color: "#2563eb",
    colorGlow: "rgba(37, 99, 235, 0.75)",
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
    colorGlow: "rgba(239, 68, 68, 0.75)",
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
    colorGlow: "rgba(249, 115, 22, 0.75)",
    asset: "orange",
    icon: Award,
  },
} as const;

export type BrandColor = keyof typeof brandColors;
export const colorOrder: BrandColor[] = ["azul", "rojo", "naranja"];

const CYCLE_MS = 4500; // 4.5 seconds per section

export function InteractiveBrandMark() {
  const [selected, setSelected] = useState<BrandColor>("azul");
  const [timerKey, setTimerKey] = useState(0);

  const active = brandColors[selected];
  const IconComp = active.icon;

  // Auto-advance cycle: advances every 4.5 seconds, resetting cleanly when selected changes
  useEffect(() => {
    const timer = setInterval(() => {
      setSelected((curr) => {
        const nextIdx = (colorOrder.indexOf(curr) + 1) % colorOrder.length;
        return colorOrder[nextIdx];
      });
      setTimerKey((k) => k + 1);
    }, CYCLE_MS);

    return () => clearInterval(timer);
  }, [selected, timerKey]);

  // Click handler: user selects color directly from the shield; cycle continues
  const handleSelect = useCallback(
    (color: BrandColor) => {
      if (color === selected) return;
      setSelected(color);
      setTimerKey((k) => k + 1);
    },
    [selected],
  );

  // SVG coordinate click handler as an extra guarantee for direct shield clicks
  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 504;
    const y = ((e.clientY - rect.top) / rect.height) * 538;

    if (y <= 125) {
      handleSelect("azul");
    } else if (x < 252) {
      handleSelect("naranja");
    } else {
      handleSelect("rojo");
    }
  };

  return (
    <div
      className="brand-showcase-container"
      style={
        {
          "--brand-accent": active.color,
          "--brand-glow": active.colorGlow,
        } as CSSProperties
      }
    >
      {/* Large Centered Interactive SVG Shield */}
      <div className="brand-interactive-stage">
        <svg
          className="brand-interactive-mark-large"
          viewBox="0 0 504 538"
          role="img"
          aria-hidden="true"
          onClick={handleSvgClick}
        >
          <defs>
            <filter
              id="brand-mark-outline"
              x="-12%"
              y="-12%"
              width="124%"
              height="124%"
              colorInterpolationFilters="sRGB"
            >
              <feMorphology in="SourceAlpha" operator="dilate" radius="3" result="expanded" />
              <feFlood floodColor="#ffffff" result="outlineColor" />
              <feComposite in="outlineColor" in2="expanded" operator="in" result="outerOutline" />
              <feComposite in="outerOutline" in2="SourceAlpha" operator="out" result="outline" />
              <feMerge>
                <feMergeNode in="outline" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 1. Inactive Ring Pieces */}
          {colorOrder
            .filter((color) => color !== selected)
            .map((color) => {
              const item = brandColors[color];
              return (
                <image
                  key={color}
                  className={`brand-mark-piece brand-mark-piece-${item.asset}`}
                  href={`/images/procicats5-ring-${item.asset}.png`}
                  x="0"
                  y="0"
                  width="504"
                  height="538"
                  style={{ pointerEvents: "none" }}
                  aria-hidden="true"
                />
              );
            })}

          {/* 2. Central Core & Wordmark */}
          <image
            className="brand-mark-core"
            href="/images/procicats5-core.png"
            x="0"
            y="0"
            width="504"
            height="538"
            aria-hidden="true"
            style={{ pointerEvents: "none" }}
          />
          <image
            href="/images/procicats5-wordmark.png"
            x="0"
            y="0"
            width="504"
            height="538"
            aria-hidden="true"
            style={{ pointerEvents: "none" }}
          />

          {/* 3. ACTIVE Ring Piece - Always rendered on TOP of everything */}
          <image
            key={selected}
            className={`brand-mark-piece brand-mark-piece-${active.asset} is-active`}
            href={`/images/procicats5-ring-${active.asset}.png`}
            x="0"
            y="0"
            width="504"
            height="538"
            style={{ pointerEvents: "none", zIndex: 20 }}
            aria-hidden="true"
          />

          {/* 4. Clickable Hit-Zones (Completely invisible, no tooltips, no outlines, no borders) */}
          {/* Top Arch: Blue (Misión) */}
          <path
            d="M 60,130 C 60,35 180,22 252,22 C 324,22 444,35 444,130 L 390,135 C 365,58 300,48 252,48 C 204,48 139,58 114,135 Z"
            fill="transparent"
            className="shield-color-hitarea"
            style={{ cursor: "pointer", pointerEvents: "auto", outline: "none", stroke: "none" }}
            onClick={(e) => {
              e.stopPropagation();
              handleSelect("azul");
            }}
          />

          {/* Left Wing: Orange (Valores) */}
          <path
            d="M 60,126 L 116,132 C 95,200 120,320 252,400 L 252,435 C 160,390 60,295 60,126 Z"
            fill="transparent"
            className="shield-color-hitarea"
            style={{ cursor: "pointer", pointerEvents: "auto", outline: "none", stroke: "none" }}
            onClick={(e) => {
              e.stopPropagation();
              handleSelect("naranja");
            }}
          />

          {/* Right Wing: Red (Visión) */}
          <path
            d="M 444,126 L 388,132 C 409,200 384,320 252,400 L 252,435 C 344,390 444,295 444,126 Z"
            fill="transparent"
            className="shield-color-hitarea"
            style={{ cursor: "pointer", pointerEvents: "auto", outline: "none", stroke: "none" }}
            onClick={(e) => {
              e.stopPropagation();
              handleSelect("rojo");
            }}
          />
        </svg>

        <span className="brand-stage-hint">
          Haz clic sobre el color azul, rojo o naranja del escudo para seleccionarlo
        </span>
      </div>

      {/* Spacious Active Detail Card (Misión / Visión / Valores) */}
      <div className="brand-detail-card" aria-live="polite">
        {/* Progress Bar of the Cycle */}
        <div className="brand-cycle-track" title="Tiempo restante para el siguiente pilar">
          <div key={`${selected}-${timerKey}`} className="brand-cycle-bar" />
        </div>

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
    </div>
  );
}
