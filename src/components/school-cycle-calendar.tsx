"use client";

import { useState } from "react";
import { CalendarDays, Check } from "lucide-react";
import { schoolSessions } from "@/data/school-calendar";

const months = [
  { year: 2026, month: 10, label: "Noviembre" },
  { year: 2026, month: 11, label: "Diciembre" },
  { year: 2027, month: 0, label: "Enero" },
  { year: 2027, month: 1, label: "Febrero" },
  { year: 2027, month: 2, label: "Marzo" },
  { year: 2027, month: 3, label: "Abril" },
  { year: 2027, month: 4, label: "Mayo" },
  { year: 2027, month: 5, label: "Junio" },
  { year: 2027, month: 6, label: "Julio" },
  { year: 2027, month: 7, label: "Agosto" },
  { year: 2027, month: 8, label: "Septiembre" },
  { year: 2027, month: 9, label: "Octubre" },
  { year: 2027, month: 10, label: "Noviembre" },
];
const weekdays = ["D", "L", "M", "X", "J", "V", "S"];
const dateFormatter = new Intl.DateTimeFormat("es-MX", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

function monthKey(year: number, month: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}`;
}

function dateKey(year: number, month: number, day: number) {
  return `${monthKey(year, month)}-${String(day).padStart(2, "0")}`;
}

function formatDate(date: string) {
  return dateFormatter.format(new Date(`${date}T00:00:00Z`)).toLowerCase();
}

function getMonthDays(year: number, month: number) {
  const offset = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const count = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const leadingDays: (number | null)[] = Array.from({ length: offset }, () => null);
  const days = Array.from({ length: count }, (_, index) => index + 1);
  const trailingDays: (number | null)[] = Array.from({ length: (7 - ((offset + count) % 7)) % 7 }, () => null);
  return [...leadingDays, ...days, ...trailingDays];
}

function sessionForDate(date: string) {
  return schoolSessions.find((session) => session.start <= date && (session.end ?? session.start) >= date);
}

function sessionDateLabel(start: string, end?: string) {
  if (!end) return formatDate(start);
  const startLabel = formatDate(start);
  const endLabel = formatDate(end);
  return `${startLabel} – ${endLabel}`;
}

function categoryClass(area: string) {
  if (area === "Industrial" || area === "Formación práctica") return "is-safety";
  if (area === "Evaluación" || area === "Cierre") return "is-milestone";
  return "is-course";
}

export function SchoolCycleCalendar() {
  const [activeMonthIndex, setActiveMonthIndex] = useState(0);
  const [activeDate, setActiveDate] = useState("2026-11-14");
  const activeMonth = months[activeMonthIndex];
  const activeMonthKey = monthKey(activeMonth.year, activeMonth.month);
  const monthSessions = schoolSessions.filter((session) => session.start.slice(0, 7) === activeMonthKey);
  const activeSession = sessionForDate(activeDate);
  const cells = getMonthDays(activeMonth.year, activeMonth.month);

  const selectMonth = (index: number) => {
    const month = months[index];
    const key = monthKey(month.year, month.month);
    const firstSession = schoolSessions.find((session) => session.start.slice(0, 7) === key);
    setActiveMonthIndex(index);
    if (firstSession) setActiveDate(firstSession.start);
  };

  const selectDate = (date: string) => {
    if (sessionForDate(date)) setActiveDate(date);
  };

  return (
    <section className="school-calendar" aria-labelledby="school-calendar-title">
      <header className="school-calendar-header">
        <div>
          <p className="school-calendar-kicker"><CalendarDays size={17} aria-hidden="true" /> CURSO TÉCNICO EN URGENCIAS MÉDICAS</p>
          <h2 id="school-calendar-title">El curso, <span>fecha por fecha.</span></h2>
          <p>Elige un mes y selecciona una fecha marcada para consultar su temario.</p>
        </div>
        <span className="school-calendar-range">14 NOV 2026 <i aria-hidden="true">—</i> 13 NOV 2027</span>
      </header>

      <nav className="school-calendar-month-selector" aria-label="Meses del ciclo escolar">
        {months.map((month, index) => (
          <button
            key={`${month.year}-${month.month}`}
            type="button"
            className={index === activeMonthIndex ? "is-active" : ""}
            aria-pressed={index === activeMonthIndex}
            aria-label={`${month.label} ${month.year}`}
            onClick={() => selectMonth(index)}
          >
            <span>{month.label.slice(0, 3)}</span><small>{String(month.year).slice(2)}</small>
          </button>
        ))}
      </nav>

      <div className="school-calendar-layout">
        <div className="school-calendar-month-view">
          <header>
            <div>
              <h3>{activeMonth.label} <span>{activeMonth.year}</span></h3>
              <p>{monthSessions.length} fechas con sesión</p>
            </div>
          </header>
          <div className="school-calendar-day-grid" role="group" aria-label={`Calendario de ${activeMonth.label} ${activeMonth.year}`}>
            {weekdays.map((day, index) => <span className="school-calendar-day-label" key={`${day}-${index}`}>{day}</span>)}
            {cells.map((day, index) => {
              if (!day) return <span className="school-calendar-day-empty" key={`empty-${index}`} />;
              const date = dateKey(activeMonth.year, activeMonth.month, day);
              const session = sessionForDate(date);
              const selected = date === activeDate;
              if (!session) return <span className="school-calendar-day" key={date}>{day}</span>;
              return (
                <button
                  key={date}
                  type="button"
                  className={`school-calendar-day has-session ${categoryClass(session.area)}${selected ? " is-selected" : ""}${session.end ? " is-range" : ""}`}
                  onClick={() => selectDate(date)}
                  aria-label={`${formatDate(date)}: ${session.title}`}
                  aria-pressed={selected}
                >
                  {day}<i aria-hidden="true" />
                </button>
              );
            })}
          </div>
          <div className="school-calendar-legend" aria-label="Leyenda">
            <span><i className="is-course" aria-hidden="true" /> Temas TUM</span>
            <span><i className="is-safety" aria-hidden="true" /> Industrial y prácticas</span>
            <span><i className="is-milestone" aria-hidden="true" /> Evaluaciones y cierre</span>
          </div>
        </div>

        <section className="school-calendar-agenda" aria-labelledby="school-calendar-agenda-title">
          <header className="school-calendar-agenda-header">
            <div>
              <p>PROGRAMA DEL MES</p>
              <h3 id="school-calendar-agenda-title">Sesiones de {activeMonth.label}</h3>
            </div>
            <span>{String(monthSessions.length).padStart(2, "0")}</span>
          </header>
          <div className="school-calendar-session-list">
            {monthSessions.map((session) => {
              const selected = activeDate >= session.start && activeDate <= (session.end ?? session.start);
              return (
                <article className={`school-calendar-session${selected ? " is-selected" : ""}`} key={session.start}>
                  <button
                    type="button"
                    className="school-calendar-session-trigger"
                    onClick={() => setActiveDate(session.start)}
                    aria-pressed={selected}
                  >
                    <span className={`school-calendar-session-marker ${categoryClass(session.area)}`} aria-hidden="true" />
                    <span className="school-calendar-session-copy">
                      <small>{sessionDateLabel(session.start, session.end)}</small>
                      <strong>{session.title}</strong>
                      <span>{session.area}</span>
                    </span>
                    {selected ? <span className="school-calendar-session-state"><Check size={13} aria-hidden="true" /> Seleccionada</span> : null}
                  </button>
                  {selected && (
                    <div className="school-calendar-session-detail" aria-live="polite">
                      <span>Temario de esta fecha</span>
                      <p>{session.topics}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      </div>

      <footer className="school-calendar-note">
        <p>Un ciclo completo de formación, organizado sesión por sesión.</p>
        <details className="school-calendar-complementary">
          <summary>Contenidos complementarios y notas</summary>
          <p>El calendario indica integrar trauma pediátrico y geriátrico, urgencias gineco-obstétricas y urgencias psiquiátricas en sesiones pertinentes, sin asignarles una fecha concreta.</p>
          <p>Las sesiones industriales sin temario y la fecha del examen de Industrial se muestran según lo indicado en el documento.</p>
        </details>
      </footer>
    </section>
  );
}
