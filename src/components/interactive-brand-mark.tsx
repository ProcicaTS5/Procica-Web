"use client";

import { useState, useEffect, useCallback, useRef, type CSSProperties } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { ShieldMark, type ShieldPiece } from "./shield-mark";

export const brandColors = {
  naranja: {
    key: "naranja" as const,
    label: "MISIÓN",
    text: "Nuestra misión es elevar los estándares de seguridad y competencia técnica en la industria a través de formación práctica, humana y rigurosamente apegada a la normatividad laboral, asegurando que cada trabajador regrese sano y salvo con su familia.",
    color: "#ff7a00",
    colorGlow: "rgba(255, 122, 0, 0.45)",
  },
  rojo: {
    key: "rojo" as const,
    label: "VISIÓN",
    text: "Ser un referente de vocación y excelencia, un equipo unido, capacitado y leal, donde nadie salva solo y la vida va primero.",
    color: "#ef233c",
    colorGlow: "rgba(239, 35, 60, 0.45)",
  },
  azul: {
    key: "azul" as const,
    label: "VALORES",
    text: "Vida primero: Cada decisión se toma para proteger la vida. Disciplina y orden: Como debe ser en una emergencia, sin improvisar. Vocación de servicio: Ayudar sin esperar nada a cambio. Profesionalismo: Capacitación constante, técnica depurada. Trabajo en equipo: Nadie salva solo, todos somos un sistema. Humanidad y empatía: Atender al paciente como a nuestra propia familia. Lealtad - PROCICA TS5: Orgullo de pertenecer y portar el uniforme.",
    values: [
      {
        title: "Vida primero",
        desc: "Cada decisión se toma para proteger la vida.",
      },
      {
        title: "Disciplina y orden",
        desc: "Como debe ser en una emergencia, sin improvisar.",
      },
      {
        title: "Vocación de servicio",
        desc: "Ayudar sin esperar nada a cambio.",
      },
      {
        title: "Profesionalismo",
        desc: "Capacitación constante, técnica depurada.",
      },
      {
        title: "Trabajo en equipo",
        desc: "Nadie salva solo, todos somos un sistema.",
      },
      {
        title: "Humanidad y empatía",
        desc: "Atender al paciente como a nuestra propia familia.",
      },
      {
        title: "Lealtad - PROCICA TS5",
        desc: "Orgullo de pertenecer y portar el uniforme.",
      },
    ],
    color: "#1d72fe",
    colorGlow: "rgba(29, 114, 254, 0.45)",
  },
} as const;

export type BrandColor = keyof typeof brandColors;

const CYCLE_ORDER: BrandColor[] = ["naranja", "rojo", "azul"];
const CYCLE_INTERVAL_MS = 4000;
const VIRTUAL_LIST: BrandColor[] = [
  ...CYCLE_ORDER,
  ...CYCLE_ORDER,
  ...CYCLE_ORDER,
]; // 9 elementos: [0..2], [3..5 (centro)], [6..8]

export function InteractiveBrandMark({
  onColorChange,
}: {
  onColorChange?: (color: BrandColor) => void;
} = {}) {
  // offsetIndex 3 = azul (set 1, posición central)
  const [offsetIndex, setOffsetIndex] = useState(3);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const isHoveredRef = useRef(false);
  const touchStartY = useRef(0);
  const lastWheelTime = useRef(0);

  const activeColorIndex = ((offsetIndex % 3) + 3) % 3;
  const activeColor = CYCLE_ORDER[activeColorIndex];
  const activeBrand = brandColors[activeColor];

  // Notificar cambio de color activo al contenedor padre para iluminar el borde inferior de la sección
  useEffect(() => {
    onColorChange?.(activeColor);
  }, [activeColor, onColorChange]);

  // Avanzar hacia abajo (baja el carrusel, decrementando el índice)
  const handleDown = useCallback(() => {
    setIsTransitioning(true);
    setOffsetIndex((prev) => prev - 1);
  }, []);

  // Retroceder hacia arriba (sube el carrusel, incrementando el índice)
  const handleUp = useCallback(() => {
    setIsTransitioning(true);
    setOffsetIndex((prev) => prev + 1);
  }, []);

  // Reiniciar el contador exactamente a 4 segundos completos
  const resetTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (isHoveredRef.current) return;

    timerRef.current = setTimeout(() => {
      // El carrusel avanza automáticamente hacia abajo
      handleDown();
    }, CYCLE_INTERVAL_MS);
  }, [handleDown]);

  // Cada vez que cambia el índice activo, se inicia el contador de 4 segundos
  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [offsetIndex, resetTimer]);

  // Selección manual de color (por clic en pieza de escudo, tarjeta o dot)
  const handleSelectColor = useCallback((color: BrandColor) => {
    setIsTransitioning(true);

    const targetIdx = CYCLE_ORDER.indexOf(color);
    setOffsetIndex((prev) => {
      const currentMod = ((prev % 3) + 3) % 3;
      let diff = targetIdx - currentMod;
      if (diff === 2) diff = -1;
      if (diff === -2) diff = 1;
      return prev + diff;
    });

    // Reinicia el contador de 4 segundos completos
    resetTimer();
  }, [resetTimer]);

  // Reseteo silencioso al finalizar la transición cuando se sale del rango central [3, 4, 5]
  const handleTransitionEnd = useCallback(() => {
    const currentMod = ((offsetIndex % 3) + 3) % 3;
    const normalized = 3 + currentMod;
    if (normalized !== offsetIndex) {
      setIsTransitioning(false);
      setOffsetIndex(normalized);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
        });
      });
    }
  }, [offsetIndex]);

  const handleMouseEnter = useCallback(() => {
    isHoveredRef.current = true;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    isHoveredRef.current = false;
    resetTimer();
  }, [resetTimer]);

  // Soporte para rueda del mouse (scroll vertical suave sobre el carrusel)
  const handleWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - lastWheelTime.current < 400) return;
    if (Math.abs(e.deltaY) < 25) return;
    lastWheelTime.current = now;

    if (e.deltaY > 0) {
      handleDown();
    } else {
      handleUp();
    }
    resetTimer();
  };

  // Soporte táctil para deslizar arriba / abajo
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartY.current - e.changedTouches[0].clientY;
    if (Math.abs(diff) > 35) {
      if (diff > 0) {
        handleDown();
      } else {
        handleUp();
      }
      resetTimer();
    }
  };

  // Navegación con teclado (Flecha Arriba / Flecha Abajo)
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      handleDown();
      resetTimer();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      handleUp();
      resetTimer();
    }
  };

  return (
    <div className="brand-showcase-container">
      {/* Columna Izquierda: Escudo interactivo en tamaño grande */}
      <div
        className="brand-interactive-stage"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <svg
          className="brand-interactive-mark-large"
          viewBox="0 0 504 570"
          role="img"
          aria-label="Escudo PROCICA TS5 interactivo"
        >
          {/* 1. Escudo vectorial simétrico definido */}
          <ShieldMark
            active={activeColor}
            onSelect={(p: ShieldPiece) => handleSelectColor(p as BrandColor)}
          />

          {/* 2. Tipografía vectorizada PROCICA —— TS5 —— (Gris Lobo) */}
          <g className="brand-shield-wordmark">
            <text
              x="252"
              y="464"
              textAnchor="middle"
              fill="#737c88"
              fontSize="78"
              fontWeight="700"
            >
              PROCICA
            </text>

            <g>
              <line
                x1="60"
                y1="518"
                x2="168"
                y2="518"
                stroke="#737c88"
                strokeWidth="12"
                strokeLinecap="butt"
              />
              <text
                x="252"
                y="544"
                textAnchor="middle"
                fill="#737c88"
                fontSize="78"
                fontWeight="700"
              >
                TS5
              </text>
              <line
                x1="336"
                y1="518"
                x2="444"
                y2="518"
                stroke="#737c88"
                strokeWidth="12"
                strokeLinecap="butt"
              />
            </g>
          </g>
        </svg>
      </div>

      {/* Columna Derecha: Carrusel vertical con Misión, Visión y Valores */}
      <div
        className="brand-reactive-panel"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={
          {
            "--pillar-active-color": activeBrand.color,
            "--pillar-active-glow": activeBrand.colorGlow,
          } as CSSProperties
        }
      >
        <div className="brand-vertical-carousel-wrapper">
          {/* Ventana de visualización del carrusel (muestra 3 tarjetas centradas en la activa) */}
          <div
            className="brand-carousel-viewport"
            tabIndex={0}
            role="region"
            aria-label="Carrusel vertical de Misión, Visión y Valores"
            onWheel={handleWheel}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onKeyDown={handleKeyDown}
          >
            <div
              className="brand-carousel-track"
              onTransitionEnd={handleTransitionEnd}
              style={
                {
                  "--card-offset": offsetIndex,
                  transition: isTransitioning
                    ? "transform 0.52s cubic-bezier(0.16, 1, 0.3, 1)"
                    : "none",
                } as CSSProperties
              }
            >
              {VIRTUAL_LIST.map((key, idx) => {
                const item = brandColors[key];
                const isActive = idx === offsetIndex;

                return (
                  <article
                    key={`${key}-${idx}`}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isActive}
                    onClick={() => handleSelectColor(key)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSelectColor(key);
                      }
                    }}
                    className={`brand-pillar-card ${isActive ? "is-active" : "is-inactive"}`}
                    style={
                      {
                        "--pillar-color": item.color,
                        "--pillar-glow": item.colorGlow,
                      } as CSSProperties
                    }
                  >
                    {/* Franja vertical izquierda con el color respectivo */}
                    <div className="brand-pillar-bar" />
                    <div className="brand-pillar-body">
                      <h3 className="brand-pillar-title">{item.label}</h3>
                      {"values" in item && item.values ? (
                        <div
                          className="brand-pillar-values-list"
                          onWheel={(e) => {
                            const target = e.currentTarget;
                            const canScrollDown =
                              target.scrollHeight > target.clientHeight &&
                              target.scrollTop + target.clientHeight <
                                target.scrollHeight - 1;
                            const canScrollUp = target.scrollTop > 1;
                            if (
                              (e.deltaY > 0 && canScrollDown) ||
                              (e.deltaY < 0 && canScrollUp)
                            ) {
                              e.stopPropagation();
                            }
                          }}
                        >
                          {item.values.map((val, vIdx) => (
                            <div key={vIdx} className="brand-pillar-value-item">
                              <span className="brand-pillar-value-bullet">•</span>
                              <div className="brand-pillar-value-text">
                                <strong className="brand-pillar-value-title">
                                  {val.title}:
                                </strong>{" "}
                                <span className="brand-pillar-value-desc">
                                  {val.desc}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="brand-pillar-text">{item.text}</p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Controles de navegación vertical (Arriba, Dots, Abajo) */}
          <div
            className="brand-carousel-controls"
            aria-label="Controles del carrusel de pilares"
          >
            <button
              type="button"
              className="brand-carousel-nav-btn"
              onClick={handleUp}
              aria-label="Deslizar hacia arriba"
              title="Arriba"
            >
              <ChevronUp size={20} />
            </button>

            <div className="brand-carousel-dots" role="tablist">
              {CYCLE_ORDER.map((key) => {
                const isSelected = activeColor === key;
                const item = brandColors[key];
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectColor(key)}
                    className={`brand-carousel-dot ${isSelected ? "is-active" : ""}`}
                    style={{ "--dot-color": item.color } as CSSProperties}
                    aria-label={`Ver ${item.label}`}
                    title={item.label}
                  />
                );
              })}
            </div>

            <button
              type="button"
              className="brand-carousel-nav-btn"
              onClick={handleDown}
              aria-label="Deslizar hacia abajo"
              title="Abajo"
            >
              <ChevronDown size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
