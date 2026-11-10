"use client";

import React from "react";

export type ShieldPiece = "azul" | "naranja" | "rojo";

/**
 * Escudo PROCICA TS5 100% vectorial y simétrico (eje x = 252).
 * - Escudo central: costados rectos con ligero ahusamiento, quiebre definido
 *   y caída diagonal recta hacia la punta inferior (252, 352).
 * - Alas naranja y roja: simétricas con quiebre exacto en x=252.
 * - Arco azul: paralelo al escudo y con cortes paralelos a las alas.
 *
 * Al encenderse un color (en el bucle o por clic):
 * - Se agranda ligeramente (scale 1.055) hacia afuera desde el centro (252, 255).
 * - Se ilumina con brillo y resplandor (brightness + drop-shadow).
 * - Los colores no encendidos se atenúan (opacity 0.32).
 */

// Contorno central del marco blanco del escudo
const SHIELD_PATH =
  "M 134,108 C 182,44 322,44 370,108 C 365,160 356,220 344,265 C 339,282 329,294 314,305 L 252,352 L 190,305 C 175,294 165,282 160,265 C 148,220 139,160 134,108 Z";

// Arco superior azul (Misión)
const BLUE_PATH =
  "M 69,74 C 148,-5 356,-5 435,74 L 395,93 C 334,22 170,22 109,93 Z";

// Ala derecha roja (Visión); el ala izquierda naranja (Valores) es su reflejo exacto en x = 252
const WING_PATH =
  "M 432,85 C 422,130 404,215 383,285 C 377,305 366,324 349,335 L 257,395 L 257,366 L 323,325 C 339,315 352,301 359,285 C 376,225 386,155 393,104 Z";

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
};

export function ShieldMark({ active = null, onSelect }: Props) {
  const getPieceStyle = (p: ShieldPiece): React.CSSProperties => {
    const isSelected = active === p;
    const isOtherSelected = active !== null && !isSelected;

    return {
      transform: isSelected ? "scale(1.055)" : "scale(1)",
      transformOrigin: "252px 255px",
      transition:
        "transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.35s ease, filter 0.35s ease",
      opacity: isSelected ? 1 : isOtherSelected ? 0.32 : 1,
      filter: isSelected
        ? `brightness(1.24) drop-shadow(0 0 16px ${COLORS[p]})`
        : isOtherSelected
        ? "grayscale(15%)"
        : undefined,
      cursor: onSelect ? "pointer" : "default",
      outline: "none",
    };
  };

  return (
    <g>
      {/* Arco superior: Azul (Misión) */}
      <g
        className={active === "azul" ? "shield-piece is-active" : "shield-piece"}
        style={getPieceStyle("azul")}
        onClick={
          onSelect
            ? (e: React.MouseEvent) => {
                e.stopPropagation();
                onSelect("azul");
              }
            : undefined
        }
      >
        <path d={BLUE_PATH} fill={COLORS.azul} />
      </g>

      {/* Ala izquierda: Naranja (Valores) reflejo exacto en x=252 */}
      <g transform={MIRROR}>
        <g
          className={active === "naranja" ? "shield-piece is-active" : "shield-piece"}
          style={getPieceStyle("naranja")}
          onClick={
            onSelect
              ? (e: React.MouseEvent) => {
                  e.stopPropagation();
                  onSelect("naranja");
                }
              : undefined
          }
        >
          <path d={WING_PATH} fill={COLORS.naranja} />
        </g>
      </g>

      {/* Ala derecha: Rojo (Visión) */}
      <g
        className={active === "rojo" ? "shield-piece is-active" : "shield-piece"}
        style={getPieceStyle("rojo")}
        onClick={
          onSelect
            ? (e: React.MouseEvent) => {
                e.stopPropagation();
                onSelect("rojo");
              }
            : undefined
        }
      >
        <path d={WING_PATH} fill={COLORS.rojo} />
      </g>

      {/* Escudo central: fondo negro + marco blanco */}
      <path
        d={SHIELD_PATH}
        fill="#050608"
        stroke="#ffffff"
        strokeWidth={RIM}
        strokeLinejoin="round"
      />

      {/* Flama central */}
      <image
        href="/images/procicats5-flame.png"
        x="190"
        y="95"
        width="128"
        height="200"
        style={{ pointerEvents: "none" }}
      />
    </g>
  );
}
