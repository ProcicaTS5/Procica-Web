"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X, Expand, Pause, Play } from "lucide-react";
import Image from "next/image";

const companies = [
  { name: "Volkswagen", logo: "/images/companies/volkswagen.jpg", width: 600, height: 600, variant: "volkswagen", sector: "Sector Automotriz" },
  { name: "Audi", logo: "/images/companies/audi.svg", width: 320, height: 120, variant: "audi", sector: "Automotriz Premium" },
  { name: "Autotek", logo: "/images/companies/autotek.jpg", width: 160, height: 85, variant: "autotek", sector: "Autopartes y Estampado" },
  { name: "FFT México", logo: "/images/companies/fft.webp", width: 3508, height: 1476, variant: "fft", sector: "Líneas de Producción y Automatización" },
  { name: "HCB Integración Industrial", logo: "/images/companies/hcb.jpg", width: 200, height: 200, variant: "hcb", sector: "Integración Industrial" },
  { name: "RS Automation México", logo: "/images/companies/rs-automation.jpg", width: 200, height: 200, variant: "rs", sector: "Robótica y Automatización" },
];

const sessions = [
  { title: "El conocimiento se comparte.", category: "FORMACIÓN EN EQUIPO", photo: "photo-1524178232363-1fb2b075b655", text: "Sesiones participativas para compartir ideas y desarrollar habilidades en equipo." },
  { title: "La práctica hace la diferencia.", category: "APRENDIZAJE EN CAMPO", photo: "photo-1504307651254-35680f356dfd", text: "Preparación enfocada en los desafíos del entorno de trabajo." },
  { title: "Más preparación, mejores decisiones.", category: "DESARROLLO PROFESIONAL", photo: "photo-1516321318423-f06f85e504b3", text: "Espacios para aprender, resolver dudas y conectar la teoría con la práctica." },
];

function getInitialSlots(active: number, total: number = companies.length) {
  return Array.from({ length: total }, (_, i) => {
    let diff = i - active;
    while (diff > 3) diff -= total;
    while (diff < -2) diff += total;
    return diff;
  });
}

function CompanyMark({ company }: { company: (typeof companies)[number] }) {
  return (
    <Image
      className={`company-brand-image company-brand-${company.variant}`}
      src={company.logo}
      alt={`Logotipo de ${company.name}`}
      width={company.width}
      height={company.height}
      unoptimized
      priority
    />
  );
}

export function ExperienceSection() {
  const dialog = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);
  const directionRef = useRef<number>(1);

  const [activeIndex, setActiveIndex] = useState(0);
  const [slots, setSlots] = useState<number[]>(() => getInitialSlots(0));
  const [resettingIndex, setResettingIndex] = useState<number | null>(null);

  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [timerKey, setTimerKey] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);

  const activeCompany = companies[activeIndex];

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

  // Auto-advance every 2 seconds ("cada 2 segundos cambia a la siguiente")
  useEffect(() => {
    if (isPaused || isHovered) return;
    const interval = setInterval(() => {
      next();
    }, 2000);
    return () => clearInterval(interval);
  }, [isPaused, isHovered, timerKey, next]);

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

  // Evidence dialog modal handling
  useEffect(() => {
    if (selected !== null) dialog.current?.showModal();
    else dialog.current?.close();
  }, [selected]);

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
            <p className="eyebrow">EXPERIENCIA QUE SE VE</p>
            <h2 id="experience-title">De persona a persona.<br /><span>De equipo a equipo.</span></h2>
          </div>
          <div className="experience-intro">
            <p>Un espacio para mostrar las empresas y los equipos que han formado parte de nuestra historia.</p>
            <span className="sample-tag">Propuesta de contenido · Relaciones por confirmar</span>
          </div>
        </div>

        <div className="company-heading">
          <span>EMPRESAS Y SECTORES · MARCAS DE REFERENCIA</span>
          <div className="carousel-controls">
            <button
              className="carousel-play"
              onClick={() => setIsPaused(!isPaused)}
              aria-label={isPaused ? "Reanudar carrusel automático" : "Pausar carrusel automático"}
              aria-pressed={isPaused}
              title={isPaused ? "Reanudar rotación automática (cada 2s)" : "Pausar rotación"}
            >
              {isPaused ? <Play size={16} /> : <Pause size={16} />}
            </button>
            <button onClick={prev} aria-label="Ver empresa anterior" title="Empresa anterior">
              <ArrowLeft size={18} />
            </button>
            <button onClick={next} aria-label="Ver siguiente empresa" title="Siguiente empresa">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Focused Showcase Stage (Two-layer choreography: se centra > se expande > se contrae > se va a la izq) */}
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
                  <div className="company-card-top">
                    <span className="company-card-index">0{index + 1}</span>
                    {isActive ? (
                      <span className="company-card-badge">
                        <span className="company-card-dot" /> DESTACADA
                      </span>
                    ) : (
                      <span className="company-card-badge-muted">PROCICATS5</span>
                    )}
                  </div>

                  <div className="company-card-logo-wrap">
                    <CompanyMark company={company} />
                  </div>

                  <div className="company-card-info">
                    <strong className="company-card-name">{company.name}</strong>
                    <span className="company-card-sector">{company.sector}</span>
                  </div>

                  {!isActive && <div className="company-opaque-overlay" aria-hidden="true" />}
                  <span className="company-card-line" />
                </div>
              </div>
            );
          })}
        </div>

        {/* 2-Second Timer Progress Bar */}
        <div className="company-timer-track" aria-hidden="true" title="Progreso del ciclo de 2 segundos">
          <div
            key={`${activeIndex}-${timerKey}`}
            className={`company-timer-bar ${isPaused || isHovered ? "is-paused" : ""}`}
          />
        </div>

        {/* Interactive Dots Pagination */}
        <div className="company-dots" role="tablist" aria-label="Seleccionar empresa destacada">
          {companies.map((company, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={company.name}
                role="tab"
                aria-selected={isSelected}
                aria-label={`Mostrar ${company.name}`}
                className={`company-dot ${isSelected ? "is-active" : ""}`}
                onClick={() => goTo(index)}
              >
                <span className="company-dot-pill">
                  <span className="company-dot-num">0{index + 1}</span>
                  <span className="company-dot-name">{company.name}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Carousel Metadata & Live status */}
        <div className="company-meta">
          <span>
            <span className={`carousel-live-dot ${isPaused || isHovered ? "is-paused" : ""}`} />
            {isPaused
              ? "ROTACIÓN PAUSADA · SELECCIONA UNA EMPRESA"
              : isHovered
              ? "PAUSADO POR CURSOR · EXPLORA LA EMPRESA"
              : `ROTACIÓN CADA 2 SEGUNDOS · ${activeCompany.name.toUpperCase()}`}
          </span>
          <span>0{activeIndex + 1} / 06 MARCAS · RELACIONES POR CONFIRMAR</span>
        </div>

        <p className="experience-disclaimer">
          Logotipos de las marcas Volkswagen, Audi, Autotek, FFT, HCB y RS Automation. Las relaciones comerciales o de capacitación con PROCICATS5 están pendientes de confirmación.
        </p>

        {/* Evidence Gallery */}
        <div className="evidence-heading">
          <div>
            <p className="eyebrow">EL APRENDIZAJE EN ACCIÓN</p>
            <h3>Historias que se construyen<br />en cada capacitación.</h3>
          </div>
          <p>Aquí integraremos fotografías reales de los cursos,<br />las prácticas y las personas que los hacen posibles.</p>
        </div>

        <div className="evidence-grid">
          {sessions.map((session, index) => (
            <button
              className="evidence-card"
              key={session.title}
              onClick={() => setSelected(index)}
              aria-label={`Ampliar imagen de referencia: ${session.title}`}
            >
              <div
                className="evidence-photo"
                style={{ backgroundImage: `url(https://images.unsplash.com/${session.photo}?auto=format&fit=crop&w=1000&q=85)` }}
              >
                <span className="reference-badge">IMAGEN DE REFERENCIA</span>
                <span className="evidence-expand"><Expand size={18} /></span>
              </div>
              <div className="evidence-caption">
                <span>{session.category}</span>
                <h4>{session.title}</h4>
                <ArrowUpRight size={20} />
              </div>
            </button>
          ))}
        </div>

        <p className="catalog-note">
          Las fotografías son ilustrativas de Unsplash y no documentan cursos impartidos por PROCICATS5. Se sustituirán por evidencia proporcionada por la empresa.
        </p>
      </div>

      <dialog
        ref={dialog}
        className="evidence-dialog"
        aria-labelledby="evidence-title"
        onCancel={() => setSelected(null)}
        onClick={event => {
          if (event.target === event.currentTarget) setSelected(null);
        }}
      >
        {selected !== null && (
          <>
            <button className="evidence-close" onClick={() => setSelected(null)} aria-label="Cerrar fotografía">
              <X />
            </button>
            <div
              className="evidence-large"
              role="img"
              aria-label={`Imagen ilustrativa: ${sessions[selected].title}`}
              style={{ backgroundImage: `url(https://images.unsplash.com/${sessions[selected].photo}?auto=format&fit=crop&w=1600&q=85)` }}
            />
            <div className="evidence-detail">
              <p className="eyebrow">IMAGEN DE REFERENCIA · NO ES EVIDENCIA REAL</p>
              <h3 id="evidence-title">{sessions[selected].title}</h3>
              <p>{sessions[selected].text}</p>
              <div className="gallery-controls">
                <button
                  onClick={() => setSelected((selected + sessions.length - 1) % sessions.length)}
                  aria-label="Fotografía anterior"
                >
                  <ArrowLeft size={18} />
                </button>
                <span aria-live="polite">{selected + 1} / {sessions.length}</span>
                <button
                  onClick={() => setSelected((selected + 1) % sessions.length)}
                  aria-label="Fotografía siguiente"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
