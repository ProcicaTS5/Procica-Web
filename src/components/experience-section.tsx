"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";

const companies = [
  {
    name: "Bachoco",
    image: "/images/companies/bachoco.webp",
    sector: "Industria Avícola y Alimentos",
  },
  {
    name: "Driscoll's",
    image: "/images/companies/driscolls.webp",
    sector: "Agroindustria y Producción de Berries",
  },
  {
    name: "Resirene",
    image: "/images/companies/resirene.webp",
    sector: "Industria Petroquímica y Polímeros",
  },
  {
    name: "SARO",
    image: "/images/companies/saro.webp",
    sector: "Servicios de Automatización y Robótica",
  },
  {
    name: "Regio Gas Central",
    image: "/images/companies/regio-gas-central.webp",
    sector: "Distribución de Gas LP y Energía",
  },
  {
    name: "HARBEnit",
    image: "/images/companies/harbenit.webp",
    sector: "Estructuras Metálicas y Construcción Industrial",
  },
  {
    name: "TAVIMSA",
    image: "/images/companies/tavimsa.webp",
    sector: "Mantenimiento Industrial y Maquinados",
  },
];

function getSlot(index: number, active: number, total: number = companies.length): number {
  let diff = (index - active) % total;
  while (diff > 3) diff -= total;
  while (diff < -3) diff += total;
  return diff;
}

export function ExperienceSection() {
  const touchStartX = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const prevActiveRef = useRef(0);
  const [isHovered, setIsHovered] = useState(false);

  // Update previous active index after render
  useEffect(() => {
    prevActiveRef.current = activeIndex;
  }, [activeIndex]);

  const next = useCallback(() => {
    setActiveIndex(prev => (prev + 1) % companies.length);
  }, []);

  const prev = useCallback(() => {
    setActiveIndex(prev => (prev - 1 + companies.length) % companies.length);
  }, []);

  const goTo = useCallback((targetIndex: number) => {
    if (targetIndex === activeIndex) return;
    setActiveIndex(targetIndex);
  }, [activeIndex]);

  const handleCardClick = (idx: number) => {
    if (idx === activeIndex) return;
    const currentSlot = getSlot(idx, activeIndex);
    if (currentSlot === 1) next();
    else if (currentSlot === -1) prev();
    else goTo(idx);
  };

  // Auto-advance every 3.2 seconds
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      next();
    }, 3200);
    return () => clearInterval(interval);
  }, [isHovered, next]);

  // Mobile touch gestures
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 40) {
      if (deltaX < 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  const prevActive = prevActiveRef.current;

  return (
    <section className="experience-section" id="experiencia" aria-labelledby="experience-title">
      <div className="container">
        <div className="section-heading">
          <div>
            <h2 id="experience-title">
              De persona a persona.<br />
              <span>De equipo a equipo.</span>
            </h2>
          </div>
          <div className="experience-intro">
            <p>Un espacio para mostrar las empresas y los equipos que han formado parte de nuestra historia.</p>
          </div>
        </div>
      </div>

      {/* Wide 7-Card Stage spanning across the section */}
      <div
        className="company-showcase-stage"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        role="region"
        aria-roledescription="carrusel"
        aria-label="Carrusel interactivo de marcas de referencia"
        tabIndex={0}
        onKeyDown={e => {
          if (e.key === "ArrowLeft") prev();
          if (e.key === "ArrowRight") next();
        }}
      >
        {companies.map((company, index) => {
          const currentSlot = getSlot(index, activeIndex);
          const prevSlot = getSlot(index, prevActive);
          const isWrapping = Math.abs(currentSlot - prevSlot) > 2;
          const isActive = currentSlot === 0;

          return (
            <div
              key={company.name}
              data-slot={currentSlot}
              className={`company-stage-card ${isActive ? "is-active" : "is-inactive"} ${isWrapping ? "is-resetting" : ""}`}
              style={{
                "--slot": currentSlot,
                ...(isWrapping ? { transition: "none" } : {}),
              } as React.CSSProperties}
              onClick={() => handleCardClick(index)}
              role="button"
              tabIndex={isActive ? 0 : -1}
              aria-current={isActive ? "true" : undefined}
              aria-label={`${company.name} · ${company.sector}${isActive ? " (empresa activa en grande)" : " (haz clic para destacar)"}`}
            >
              <div className="company-card-inner">
                <div className="company-card-photo-wrap">
                  <Image
                    src={company.image}
                    alt={`Logotipo de ${company.name}`}
                    fill
                    sizes="(max-width: 768px) 250px, 340px"
                    className="company-card-photo"
                    priority={Math.abs(currentSlot) <= 1}
                  />
                </div>
                {!isActive && <div className="company-opaque-overlay" aria-hidden="true" />}
                <span className="company-card-line" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="container">
        {/* Active Company Name & Sector (Large, styled & centered below the carousel) */}
        <div className="company-active-caption" aria-live="polite">
          <div key={activeIndex} className="company-active-reveal">
            <h3 className="company-active-name">{companies[activeIndex].name}</h3>
            <p className="company-active-sector">{companies[activeIndex].sector}</p>
            <span className="company-active-bar" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
