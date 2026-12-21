"use client";

import { useState } from "react";
import { BookOpen, ChevronDown, Layers } from "lucide-react";
import { schoolSessions, schoolCalendarComplementaryTopics } from "@/data/school-calendar";

type SyllabusGroupKey =
  | "Todos"
  | "Área I · Fundamentos"
  | "Área II · Evaluación del paciente"
  | "Área III · Soporte vital"
  | "Área IV · Trauma"
  | "Área V · Urgencias médicas"
  | "Área VI · Manejo avanzado"
  | "Industrial"
  | "Prácticas y evaluación";

const SYLLABUS_GROUPS: { key: SyllabusGroupKey; shortLabel: string }[] = [
  { key: "Todos", shortLabel: "Todo el temario" },
  { key: "Área I · Fundamentos", shortLabel: "Área I · Fundamentos" },
  { key: "Área II · Evaluación del paciente", shortLabel: "Área II · Evaluación" },
  { key: "Área III · Soporte vital", shortLabel: "Área III · Soporte vital" },
  { key: "Área IV · Trauma", shortLabel: "Área IV · Trauma" },
  { key: "Área V · Urgencias médicas", shortLabel: "Área V · Urgencias" },
  { key: "Área VI · Manejo avanzado", shortLabel: "Área VI · Avanzado" },
  { key: "Industrial", shortLabel: "Seguridad Industrial" },
  { key: "Prácticas y evaluación", shortLabel: "Prácticas y evaluación" },
];

function mapGroup(area: string): SyllabusGroupKey {
  if (area === "Área I · Fundamentos") return "Área I · Fundamentos";
  if (area === "Área II · Evaluación del paciente") return "Área II · Evaluación del paciente";
  if (area === "Área III · Soporte vital" || area === "Áreas III y VII") return "Área III · Soporte vital";
  if (area === "Área IV · Trauma") return "Área IV · Trauma";
  if (area === "Área V · Urgencias médicas") return "Área V · Urgencias médicas";
  if (area === "Área VI · Manejo avanzado" || area === "Áreas VI y VII") return "Área VI · Manejo avanzado";
  if (area === "Industrial") return "Industrial";
  return "Prácticas y evaluación";
}

function categoryClass(area: string) {
  if (area === "Industrial" || area === "Formación práctica") return "is-safety";
  if (area === "Evaluación" || area === "Cierre") return "is-milestone";
  return "is-course";
}

const syllabusModules = schoolSessions
  .filter((session) => {
    const lowerTopics = session.topics.toLowerCase();
    const isEmptyPlaceholder =
      lowerTopics.includes("no especifica el tema") ||
      lowerTopics.includes("no proporciona un temario");
    const isCalendarMilestone =
      session.title === "Inauguración" || session.area === "Cierre";
    return !isEmptyPlaceholder && !isCalendarMilestone;
  })
  .map((session, index) => ({
    id: `${index + 1}-${session.title}`,
    number: String(index + 1).padStart(2, "0"),
    area: session.area,
    group: mapGroup(session.area),
    title: session.title,
    topics: session.topics
      .replace(/ revisados hasta esta fecha\.$/i, ".")
      .replace(/ de la etapa descrita en el calendario\.$/i, " del programa."),
  }));

export function SchoolSyllabus() {
  const [activeGroup, setActiveGroup] = useState<SyllabusGroupKey>("Todos");
  const [expandedId, setExpandedId] = useState<string | null>(syllabusModules[0]?.id ?? null);

  const visibleModules =
    activeGroup === "Todos"
      ? syllabusModules
      : syllabusModules.filter((item) => item.group === activeGroup);

  const toggleModule = (id: string) => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <section
      className="school-calendar school-syllabus"
      id="calendario"
      aria-labelledby="school-syllabus-title"
    >
      <header className="school-calendar-header">
        <div>
          <p className="school-calendar-kicker">
            <BookOpen size={17} aria-hidden="true" /> CURSO TÉCNICO EN URGENCIAS MÉDICAS
          </p>
          <h2 id="school-syllabus-title">
            Plan de estudios <span>y temario.</span>
          </h2>
          <p>
            Explora los módulos académicos, normas de seguridad industrial y prácticas de campo del programa.
          </p>
        </div>
        <span className="school-calendar-range">
          {syllabusModules.length} MÓDULOS <i aria-hidden="true">·</i> FECHAS PRÓXIMAMENTE
        </span>
      </header>

      <nav className="school-syllabus-filters" aria-label="Filtrar temario por área">
        {SYLLABUS_GROUPS.map((group) => {
          const isActive = activeGroup === group.key;
          return (
            <button
              key={group.key}
              type="button"
              className={isActive ? "school-syllabus-filter is-active" : "school-syllabus-filter"}
              aria-pressed={isActive}
              onClick={() => {
                setActiveGroup(group.key);
                const firstInGroup =
                  group.key === "Todos"
                    ? syllabusModules[0]
                    : syllabusModules.find((m) => m.group === group.key);
                setExpandedId(firstInGroup?.id ?? null);
              }}
            >
              {group.shortLabel}
            </button>
          );
        })}
      </nav>

      <div className="school-syllabus-grid">
        {visibleModules.map((mod) => {
          const isOpen = expandedId === mod.id;
          return (
            <article
              key={mod.id}
              className={`school-syllabus-card${isOpen ? " is-open" : ""}`}
            >
              <button
                type="button"
                className="school-syllabus-trigger"
                aria-expanded={isOpen}
                onClick={() => toggleModule(mod.id)}
              >
                <span className={`school-syllabus-num ${categoryClass(mod.area)}`}>
                  {mod.number}
                </span>
                <span className="school-syllabus-heading">
                  <small>{mod.area}</small>
                  <strong>{mod.title}</strong>
                </span>
                <ChevronDown
                  size={18}
                  className="school-syllabus-chevron"
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="school-syllabus-body">
                  <span>Contenidos del módulo</span>
                  <p>{mod.topics}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <footer className="school-calendar-note school-syllabus-note">
        <div className="school-syllabus-legend" aria-label="Áreas del programa">
          <span><i className="is-course" aria-hidden="true" /> Atención Prehospitalaria (TUM)</span>
          <span><i className="is-safety" aria-hidden="true" /> Seguridad Industrial y prácticas</span>
          <span><i className="is-milestone" aria-hidden="true" /> Evaluaciones</span>
        </div>

        <details className="school-calendar-complementary">
          <summary>
            <Layers size={14} aria-hidden="true" /> Contenidos complementarios integrados
          </summary>
          <p>{schoolCalendarComplementaryTopics.replace(/, sin asignarles una fecha concreta\.$/i, ".")}</p>
          <p>
            El calendario con fechas específicas del próximo ciclo se publicará próximamente una vez confirmada la programación oficial.
          </p>
        </details>
      </footer>
    </section>
  );
}
