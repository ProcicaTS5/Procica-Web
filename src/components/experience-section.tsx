"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";

const companies = [
  {
    name: "Volkswagen",
    image: "/images/companies/volkswagen.webp",
    sector: "Sector Automotriz · Planta Puebla",
  },
  {
    name: "Audi",
    image: "/images/companies/audi.webp",
    sector: "Automotriz Premium · Planta San José Chiapa",
  },
  {
    name: "Autotek",
    image: "/images/companies/autotek.webp",
    sector: "Autopartes y Estampado Industrial",
  },
  {
    name: "FFT México",
    image: "/images/companies/fft.webp",
    sector: "Líneas de Producción y Robótica",
  },
  {
    name: "HCB Integración Industrial",
    image: "/images/companies/hcb.webp",
    sector: "Integración Industrial y Automatización",
  },
  {
    name: "RS Automation México",
    image: "/images/companies/rs-automation.webp",
    sector: "Robótica y Celdas de Automatización",
  },
];

function getInitialSlots(active: number, total: number = companies.length) {
  return Array.from({ length: total }, (_, i) => {
    let diff = i - active;
    while (diff > 3) diff -= total;
    while (diff < -2) diff += total;
    return diff;
  });
}

export function ExperienceSection() {
  const touchStartX = useRef<number | null>(null);
  const directionRef = useRef<number>(1);

  const [activeIndex, setActiveIndex] = useState(0);
  const [slots, setSlots] = useState<number[]>(() => getInitialSlots(0));
  const [resettingIndex, setResettingIndex] = useState<number | null>(null);

  const [isHovered, setIsHovered] = useState(false);
  const [timerKey, setTimerKey] = useState(0);

  // Advance to next company (quick slide transition: centers and expands)
  const next = useCallback(() => {
    directionRef.current = 1;
    setTimerKey(k => k + 1);
    setActiveIndex(prev => (prev + 1) % companies.length);
    setSlots(prevSlots => {
      const prepared = prevSlots.map(s => (s === -3 ? 3 : s));
      return prepared.map(s => s - 1);
    });
  }, []);

  // Return to previous company
  const prev = useCallback(() => {
    directionRef.current = -1;
    setTimerKey(k => k + 1);
    setActiveIndex(prev => (prev - 1 + companies.length) % companies.length);
    setSlots(prevSlots => {
      const prepared = prevSlots.map(s => (s === 3 ? -3 : s));
      return prepared.map(s => s + 1);
    });
  }, []);

  // Direct jump to a specific company
  const goTo = useCallback((targetIndex: number) => {
    if (targetIndex === activeIndex) return;
    setTimerKey(k => k + 1);
    setActiveIndex(targetIndex);
    setSlots(getInitialSlots(targetIndex));
  }, [activeIndex]);

  // Click on any card: if adjacent, step naturally; otherwise jump
  const handleCardClick = (idx: number) => {
    const slot = slots[idx];
    if (slot === 0) return;
    if (slot === 1) next();
    else if (slot === -1) prev();
    else goTo(idx);
  };

  // Auto-advance every 3 seconds
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      next();
    }, 3000);
    return () => clearInterval(interval);
  }, [isHovered, timerKey, next]);

  // Invisibly reposition the off-screen buffer card once its slide finishes
  const handleTransitionEnd = (index: number, e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget || e.propertyName !== "transform") return;
    if (slots[index] === -3) {
      setResettingIndex(index);
      setSlots(prev => prev.map((s, i) => (i === index ? 3 : s)));
    } else if (slots[index] === 3 && directionRef.current === -1) {
      setResettingIndex(index);
      setSlots(prev => prev.map((s, i) => (i === index ? -3 : s)));
    }
  };

  // Re-enable CSS transitions after the off-screen buffer jump
  useEffect(() => {
    if (resettingIndex !== null) {
      const id = requestAnimationFrame(() => {
        setResettingIndex(null);
      });
      return () => cancelAnimationFrame(id);
    }
  }, [resettingIndex]);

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

      {/* Wide 5-Card Stage spanning across the section (2 left, 1 center, 2 right) */}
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
          const slot = slots[index];
          const isActive = slot === 0;
          const isResetting = resettingIndex === index;

          return (
            <div
              key={company.name}
              data-slot={slot}
              className={`company-stage-card ${isActive ? "is-active" : "is-inactive"} ${isResetting ? "is-resetting" : ""}`}
              style={{ "--slot": slot } as React.CSSProperties}
              onClick={() => handleCardClick(index)}
              onTransitionEnd={e => handleTransitionEnd(index, e)}
              role="button"
              tabIndex={isActive ? 0 : -1}
              aria-current={isActive ? "true" : undefined}
              aria-label={`${company.name} · ${company.sector}${isActive ? " (empresa activa en grande)" : " (haz clic para destacar)"}`}
            >
              <div className="company-card-inner">
                <div className="company-card-photo-wrap">
                  <Image
                    src={company.image}
                    alt={`Imagen de referencia de ${company.name}`}
                    fill
                    sizes="(max-width: 768px) 250px, 340px"
                    className="company-card-photo"
                    priority={Math.abs(slot) <= 1}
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
