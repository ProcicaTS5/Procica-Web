"use client";

export type ShieldPiece = "azul" | "naranja" | "rojo";

/**
 * Escudo PROCICA TS5 100% vectorial y simétrico (eje x = 252).
 * - Escudo central: costados rectos con ligero ahusamiento, quiebre definido
 *   y caída diagonal recta hacia la punta inferior (252, 352).
 * - Alas naranja y roja: calcadas de la geometría de procicats5-ring-red.png /
 *   procicats5-ring-orange.png (costado recto, un solo quiebre y diagonal recta
 *   hacia el centro), extendidas en la parte superior para encajar con el arco azul
 *   manteniendo la separación uniforme de ~15px.
 * - Arco azul: paralelo al borde superior del escudo con la misma separación (~15px)
 *   y cortes diagonales paralelos a las alas.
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
  const pieceProps = (p: ShieldPiece) => ({
    fill: COLORS[p],
    className: active === p ? "shield-piece is-active" : "shield-piece",
    style: {
      ...(active === p
        ? { filter: `brightness(1.15) drop-shadow(0 0 10px ${COLORS[p]})` }
        : {}),
      ...(onSelect ? { cursor: "pointer", outline: "none" } : {}),
    },
    onClick: onSelect
      ? (e: React.MouseEvent) => {
          e.stopPropagation();
          onSelect(p);
        }
      : undefined,
  });

  return (
    <g>
      {/* Arco superior: Azul (Misión) */}
      <path d={BLUE_PATH} {...pieceProps("azul")} />

      {/* Ala izquierda: Naranja (Valores) */}
      <path d={WING_PATH} transform={MIRROR} {...pieceProps("naranja")} />

      {/* Ala derecha: Rojo (Visión) */}
      <path d={WING_PATH} {...pieceProps("rojo")} />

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
