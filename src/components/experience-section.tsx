"use client";

import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  CarFront,
  Cog,
  Factory,
  Handshake,
  Layers3,
  MoreHorizontal,
  Pause,
  Play,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type TouchEvent } from "react";
import { companyWork } from "@/data/experience";

const filters = [
  { id: "all", label: "Todas", icon: BriefcaseBusiness },
  { id: "automotive", label: "Automotriz", icon: CarFront },
  { id: "industrial", label: "Industrial", icon: Factory },
  { id: "automation", label: "Automatización", icon: Cog },
  { id: "integration", label: "Integración", icon: Layers3 },
  { id: "other", label: "Otros", icon: MoreHorizontal },
] as const;

type FilterId = (typeof filters)[number]["id"];
type Company = (typeof companyWork)[number];

function companyFitsFilter(company: Company, filter: FilterId) {
  if (filter === "all") return true;
  const sector = company.sector.toLocaleLowerCase("es-MX");
  const matches = {
    automotive: /automotriz|autopartes/.test(sector),
    industrial: /industrial|líneas de producción/.test(sector),
    automation: /automatización|robótica/.test(sector),
    integration: /integración/.test(sector),
    other: !/automotriz|autopartes|industrial|líneas de producción|automatización|robótica|integración/.test(sector),
  };
  return matches[filter];
}

function logoDimensions(company: Company) {
  if (company.name === "Volkswagen") return { width: 600, height: 600 };
  if (company.name === "Audi") return { width: 320, height: 120 };
  if (company.name === "Autotek") return { width: 160, height: 85 };
  if (company.name === "FFT México") return { width: 3508, height: 1476 };
  return { width: 200, height: 200 };
}

export function ExperienceSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [filter, setFilter] = useState<FilterId>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [timerKey, setTimerKey] = useState(0);

  const visibleCompanies = useMemo(
    () => companyWork.filter((company) => companyFitsFilter(company, filter)),
    [filter],
  );
  const activeCompany = visibleCompanies[activeIndex];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotionPreference = () => setReducedMotion(media.matches);
    syncMotionPreference();
    media.addEventListener("change", syncMotionPreference);
    return () => media.removeEventListener("change", syncMotionPreference);
  }, []);

  const pauseForInteraction = useCallback(() => {
    setIsPaused(true);
    setTimerKey((key) => key + 1);
  }, []);

  const goTo = useCallback((index: number, userInitiated = true) => {
    if (!visibleCompanies.length) return;
    if (userInitiated) pauseForInteraction();
    setActiveIndex((index + visibleCompanies.length) % visibleCompanies.length);
    if (userInitiated) stageRef.current?.focus({ preventScroll: true });
  }, [pauseForInteraction, visibleCompanies.length]);

  const next = useCallback((userInitiated = true) => {
    goTo(activeIndex + 1, userInitiated);
  }, [activeIndex, goTo]);

  const previous = useCallback((userInitiated = true) => {
    goTo(activeIndex - 1, userInitiated);
  }, [activeIndex, goTo]);

  useEffect(() => {
    if (isPaused || reducedMotion || visibleCompanies.length < 2) return;
    const interval = window.setInterval(() => next(false), 5200);
    return () => window.clearInterval(interval);
  }, [isPaused, reducedMotion, visibleCompanies.length, next, timerKey]);

  const selectFilter = (nextFilter: FilterId) => {
    if (nextFilter === filter) return;
    pauseForInteraction();
    setFilter(nextFilter);
    setActiveIndex(0);
  };

  const offsets = visibleCompanies.length > 2 ? [-1, 0, 1] : visibleCompanies.length === 2 ? [0, 1] : [0];
  const companiesForStage = offsets.map((offset) => ({
    company: visibleCompanies[(activeIndex + offset + visibleCompanies.length) % visibleCompanies.length],
    offset,
  })).filter(({ company }) => company);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
    pauseForInteraction();
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(distance) > 38) goTo(activeIndex + (distance < 0 ? 1 : -1));
    touchStartX.current = null;
  };

  return (
    <section className="experience-section" id="experiencia" aria-labelledby="experience-title">
      <div className="container experience-container">
        <header className="experience-heading">
          <div className="experience-heading-main">
            <p className="experience-kicker"><Handshake size={16} strokeWidth={2.1} /> Nuestros aliados</p>
            <h2 id="experience-title">De persona a persona.<br /><span>De equipo a equipo.</span></h2>
          </div>
          <div className="experience-intro">
            <p>Un espacio para mostrar las empresas y los equipos que han formado parte de nuestra historia.</p>
            <div className="experience-facts" aria-label="Datos de la galería">
              <div className="experience-fact"><BriefcaseBusiness size={19} /><span><strong>{String(companyWork.length).padStart(2, "0")}</strong><small>marcas en galería</small></span></div>
              <div className="experience-fact"><Layers3 size={19} /><span><strong>{String(new Set(companyWork.map((company) => company.sector)).size).padStart(2, "0")}</strong><small>sectores listados</small></span></div>
            </div>
          </div>
        </header>

        <div className="experience-carousel-head">
          <span className="experience-overline">EMPRESAS Y SECTORES</span>
          <div className="experience-controls" aria-label="Controles del carrusel">
            <button
              className="experience-control experience-autoplay"
              type="button"
              onClick={() => { setIsPaused((paused) => !paused); setTimerKey((key) => key + 1); }}
              aria-label={reducedMotion ? "Rotación automática desactivada por preferencia de movimiento" : isPaused ? "Reanudar carrusel automático" : "Pausar carrusel automático"}
              aria-pressed={isPaused || reducedMotion}
              title={reducedMotion ? "Desactivada por preferencia de movimiento" : isPaused ? "Reanudar rotación" : "Pausar rotación"}
              disabled={reducedMotion}
            >
              {isPaused || reducedMotion ? <Play size={17} /> : <Pause size={17} />}
            </button>
            <button className="experience-control" type="button" onClick={() => previous()} aria-label="Empresa anterior" disabled={visibleCompanies.length < 2}>
              <ArrowLeft size={19} />
            </button>
            <button className="experience-control" type="button" onClick={() => next()} aria-label="Empresa siguiente" disabled={visibleCompanies.length < 2}>
              <ArrowRight size={19} />
            </button>
          </div>
        </div>

        <div
          ref={stageRef}
          className="experience-carousel-stage"
          role="region"
          aria-roledescription="carrusel"
          aria-label="Empresas y sectores"
          tabIndex={0}
          onFocus={pauseForInteraction}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") { event.preventDefault(); previous(); }
            if (event.key === "ArrowRight") { event.preventDefault(); next(); }
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {companiesForStage.map(({ company, offset }) => {
            const isActive = offset === 0;
            const dimensions = logoDimensions(company);
            return (
              <button
                key={company.name}
                type="button"
                className={`experience-company-card${isActive ? " is-active" : ""}`}
                data-position={offset}
                onClick={() => isActive ? pauseForInteraction() : goTo(activeIndex + offset)}
                aria-current={isActive ? "true" : undefined}
                aria-label={`${isActive ? "Empresa seleccionada" : "Seleccionar"}: ${company.name}, ${company.sector}`}
                tabIndex={isActive ? 0 : -1}
              >
                <span className="experience-card-topline">
                  <span>{String(companyWork.findIndex((item) => item.name === company.name) + 1).padStart(2, "0")}</span>
                  {isActive && <span className="experience-selected-label">EN FOCO</span>}
                </span>
                <span className="experience-logo-wrap">
                  <Image
                    src={company.logo}
                    alt={`Logotipo de ${company.name}`}
                    width={dimensions.width}
                    height={dimensions.height}
                    unoptimized
                    preload={isActive}
                    draggable={false}
                  />
                </span>
                <span className="experience-card-copy">
                  <strong>{company.name}</strong>
                  <span>{company.sector}</span>
                </span>
                <span className="experience-card-accent" aria-hidden="true" />
              </button>
            );
          })}
          {visibleCompanies.length === 0 && <p className="experience-empty">No hay empresas listadas en este sector.</p>}
        </div>

        <div className="experience-pagination">
          <div className="experience-progress" aria-hidden="true">
            <span key={`${activeIndex}-${timerKey}-${filter}`} className={isPaused || reducedMotion ? "is-paused" : ""} />
          </div>
          <div className="experience-dots" aria-label="Seleccionar empresa">
            {visibleCompanies.map((company, index) => (
              <button
                key={company.name}
                type="button"
                className={index === activeIndex ? "is-current" : ""}
                onClick={() => goTo(index)}
                aria-label={`Mostrar ${company.name}`}
                aria-current={index === activeIndex ? "true" : undefined}
              />
            ))}
          </div>
          <span className="experience-count" aria-live="polite">{String(activeIndex + 1).padStart(2, "0")} <i>/</i> {String(visibleCompanies.length).padStart(2, "0")}<span>{activeCompany?.name}</span></span>
        </div>

        <div className="experience-bottom-row">
          <nav className="experience-filters" aria-label="Filtrar empresas por sector">
            {filters.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                className={filter === id ? "is-active" : ""}
                onClick={() => selectFilter(id)}
                aria-pressed={filter === id}
              >
                <Icon size={17} strokeWidth={2} /><span>{label}</span>
              </button>
            ))}
          </nav>
        </div>

        <p className="experience-disclaimer">Los logotipos y sectores se muestran como referencias. Las relaciones comerciales o de capacitación con PROCICATS5 están pendientes de confirmación.</p>
      </div>
    </section>
  );
}
