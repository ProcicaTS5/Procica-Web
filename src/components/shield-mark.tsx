"use client";

import React from "react";

export type ShieldPiece = "azul" | "naranja" | "rojo";

/**
 * Escudo PROCICA TS5 100% vectorial y simétrico (eje x = 252).
 * - Geometría limpia aprobada:
 *   - Escudo central: costados rectos con ligero ahusamiento, quiebre definido
 *     y caída diagonal recta hacia la punta inferior (252, 352).
 *   - Alas naranja y roja: simétricas con quiebre exacto en x=252.
 *   - Arco azul: paralelo al escudo y con cortes paralelos a las alas.
 * - Comportamiento lumínico:
 *   - El color activo se ilumina con brillo (brightness + drop-shadow) y opacidad 1.
 *   - Los colores inactivos se atenúan a opacidad 0.35.
 *   - Geometría estricta sin transformaciones de escala que deformen o separen las piezas.
 */

// Contorno central del escudo negro (ligeramente más ancho respecto a x = 252)
const SHIELD_PATH =
  "M 124,108 C 176,44 328,44 380,108 C 375,160 365,220 352,265 C 346,282 335,294 319,305 L 252,352 L 185,305 C 169,294 158,282 152,265 C 139,220 129,160 124,108 Z";

// Arco superior azul (Misión) ajustado al ancho del escudo
const BLUE_PATH =
  "M 59,74 C 139,-5 365,-5 445,74 L 405,93 C 341,22 163,22 99,93 Z";

// Ala derecha roja (Visión); el ala izquierda naranja (Valores) es su reflejo exacto en x = 252
const WING_PATH =
  "M 442,85 C 432,130 413,215 390,285 C 384,305 372,324 354,334 L 257,395 L 257,366 L 328,322 C 345,313 359,300 366,285 C 385,225 396,155 403,104 Z";

const MIRROR = "matrix(-1 0 0 1 504 0)";

const RIM = 12;

const COLORS: Record<ShieldPiece, string> = {
  azul: "#1d72fe",
  naranja: "#ff7a00",
  rojo: "#ef233c",
};

type Props = {
  active?: ShieldPiece | null;
  onSelect?: (piece: ShieldPiece) => void;
  strokeColor?: string;
};

export function ShieldMark({ active = null, onSelect, strokeColor = "#050608" }: Props) {
  const pieceProps = (p: ShieldPiece) => {
    const isSelected = active === p;
    const isOtherSelected = active !== null && !isSelected;

    return {
      fill: COLORS[p],
      className: isSelected ? "shield-piece is-active" : "shield-piece",
      style: {
        opacity: isSelected ? 1 : isOtherSelected ? 0.35 : 1,
        filter: isSelected
          ? `brightness(1.22) drop-shadow(0 0 14px ${COLORS[p]})`
          : undefined,
        transition: "opacity 0.4s ease, filter 0.4s ease",
        cursor: onSelect ? "pointer" : "default",
        outline: "none",
      },
      onClick: onSelect
        ? (e: React.MouseEvent) => {
            e.stopPropagation();
            onSelect(p);
          }
        : undefined,
    };
  };

  return (
    <g>
      {/* Arco superior: Azul (Misión) */}
      <path d={BLUE_PATH} {...pieceProps("azul")} />

      {/* Ala izquierda: Naranja (Valores) reflejo exacto en x=252 */}
      <path d={WING_PATH} transform={MIRROR} {...pieceProps("naranja")} />

      {/* Ala derecha: Rojo (Visión) */}
      <path d={WING_PATH} {...pieceProps("rojo")} />

      {/* Escudo central: fondo negro + marco negro */}
      <path
        d={SHIELD_PATH}
        fill="#050608"
        stroke={strokeColor}
        strokeWidth={RIM}
        strokeLinejoin="round"
      />

      {/* Flama central */}
      <image
        href="/images/procicats5-flame.png"
        x="180"
        y="82"
        width="148"
        height="230"
        style={{ pointerEvents: "none" }}
      />
    </g>
  );
}
