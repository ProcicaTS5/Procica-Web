"use client";

import { useEffect, useState, type CSSProperties } from "react";

const brandColors = {
  azul: {
    label: "Protección",
    title: "Seguridad para avanzar.",
    text: "Preparación para reconocer riesgos y cuidar a las personas en su entorno de trabajo.",
    color: "#0877bf",
    asset: "blue",
  },
  naranja: {
    label: "Prevención",
    title: "Anticiparse cambia todo.",
    text: "Conocimiento práctico para tomar mejores decisiones antes de que aparezca el riesgo.",
    color: "#f29300",
    asset: "orange",
  },
  rojo: {
    label: "Acción",
    title: "Aprender para responder.",
    text: "Habilidades que conectan la formación con lo que ocurre en el campo de trabajo.",
    color: "#e40613",
    asset: "red",
  },
} as const;

type BrandColor = keyof typeof brandColors;
const colorOrder: BrandColor[] = ["azul", "naranja", "rojo"];

export function InteractiveBrandMark() {
  const [selected, setSelected] = useState<BrandColor>("azul");
  const active = brandColors[selected];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSelected(current => colorOrder[(colorOrder.indexOf(current) + 1) % colorOrder.length]);
    }, 3500);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div
      className="brand-visual"
      aria-label="Logo de PROCICATS5 con resaltado automático de sus colores"
      style={{ "--brand-accent": active.color } as CSSProperties}
    >
      <p className="brand-visual-hint">El escudo destaca sus colores en un ciclo automático</p>
      <svg
        className="brand-interactive-mark"
        viewBox="0 0 504 538"
        role="img"
        aria-label={`Color destacado: ${active.label}`}
        style={{ "--brand-glow": active.color } as CSSProperties}
      >
        <defs>
          <filter id="brand-mark-outline" x="-8%" y="-8%" width="116%" height="116%" colorInterpolationFilters="sRGB">
            <feMorphology in="SourceAlpha" operator="dilate" radius="2" result="expanded" />
            <feFlood floodColor="#ffffff" result="outlineColor" />
            <feComposite in="outlineColor" in2="expanded" operator="in" result="outerOutline" />
            <feComposite in="outerOutline" in2="SourceAlpha" operator="out" result="outline" />
            <feMerge>
              <feMergeNode in="outline" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {colorOrder.map(color => (
          <image
            key={color}
            className={`brand-mark-piece brand-mark-piece-${brandColors[color].asset} ${selected === color ? "is-active" : ""}`}
            href={`/images/procicats5-ring-${brandColors[color].asset}.png`}
            x="0"
            y="0"
            width="504"
            height="538"
            aria-hidden="true"
          />
        ))}
        <image className="brand-mark-core" href="/images/procicats5-core.png" x="0" y="0" width="504" height="538" aria-hidden="true" />
        <image href="/images/procicats5-wordmark.png" x="0" y="0" width="504" height="538" aria-hidden="true" />
      </svg>
      <div className="brand-color-info" style={{ "--brand-accent": active.color } as CSSProperties} aria-live="off">
        <span className="brand-color-dot" aria-hidden="true" />
        <div>
          <p>{active.label} · PROCICATS5</p>
          <h3>{active.title}</h3>
          <span>{active.text}</span>
        </div>
      </div>
    </div>
  );
}
