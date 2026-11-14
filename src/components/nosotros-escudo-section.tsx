"use client";

import { useState } from "react";
import { InteractiveBrandMark, brandColors, type BrandColor } from "./interactive-brand-mark";

export function NosotrosEscudoSection() {
  const [activeColor, setActiveColor] = useState<BrandColor>("naranja");
  const current = brandColors[activeColor];

  return (
    <section
      id="escudo"
      className="nosotros-section nosotros-section--shield"
      data-active-color={activeColor}
      style={
        {
          "--shield-glow-color": current.color,
          "--shield-glow-rgba": current.colorGlow,
        } as React.CSSProperties
      }
    >
      <div className="nosotros-container">
        <div className="section-heading-centered">
          <h2>
            El significado de <span>nuestro escudo.</span>
          </h2>
        </div>

        <InteractiveBrandMark onColorChange={setActiveColor} />
      </div>

      {/* Iluminación difuminada reactiva única y exclusivamente en el borde inferior */}
      <div className="shield-bottom-glow" aria-hidden="true" />
    </section>
  );
}

