"use client";

import { useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

const months: { year: number; month: number; label: string; eventDay?: number; event?: string }[] = [
  { year: 2026, month: 8, label: "Septiembre", eventDay: 7, event: "Inicio de grupos" },
  { year: 2026, month: 9, label: "Octubre" },
  { year: 2026, month: 10, label: "Noviembre", eventDay: 16, event: "Práctica en simulador" },
  { year: 2026, month: 11, label: "Diciembre", eventDay: 18, event: "Receso" },
  { year: 2027, month: 0, label: "Enero", eventDay: 11, event: "Regreso a cursos" },
  { year: 2027, month: 1, label: "Febrero" },
  { year: 2027, month: 2, label: "Marzo" },
  { year: 2027, month: 3, label: "Abril", eventDay: 12, event: "Jornada práctica" },
  { year: 2027, month: 4, label: "Mayo" },
  { year: 2027, month: 5, label: "Junio" },
  { year: 2027, month: 6, label: "Julio" },
  { year: 2027, month: 7, label: "Agosto", eventDay: 20, event: "Cierre de ciclo" },
];

const weekdays = ["D", "L", "M", "X", "J", "V", "S"];

function getMonthDays(year: number, month: number) {
  const offset = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const count = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const leadingDays: (number | null)[] = Array.from({ length: offset }, () => null);
  return [...leadingDays, ...Array.from({ length: count }, (_, index) => index + 1)];
}

export function SchoolCycleCalendar() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeMonth = months[activeIndex];
  const progress = `${((activeIndex + 1) / months.length) * 100}%`;

  const moveMonth = (direction: -1 | 1) => {
    setActiveIndex((current) => (current + direction + months.length) % months.length);
  };

  return (
    <section className="school-calendar" aria-labelledby="school-calendar-title">
      <header className="school-calendar-header">
        <div>
          <p className="school-calendar-kicker"><CalendarDays size={17} aria-hidden="true" /> CICLO ESCOLAR · EJEMPLO VISUAL</p>
          <h2 id="school-calendar-title">Un año para <span>aprender haciendo.</span></h2>
          <p>Explora una posible secuencia de cursos, prácticas y periodos de descanso.</p>
        </div>
        <span className="school-calendar-range">SEP 2026 <i aria-hidden="true">—</i> AGO 2027</span>
      </header>

      <div className="school-calendar-layout">
        <aside className="school-calendar-agenda" aria-live="polite" aria-atomic="true">
          <div className="school-calendar-agenda-top">
            <span className="school-calendar-agenda-icon"><CalendarDays size={18} aria-hidden="true" /></span>
            <span>AGENDA DE MUESTRA</span>
          </div>
          <p className="school-calendar-agenda-count">{String(activeIndex + 1).padStart(2, "0")}<span> / 12</span></p>
          <div key={activeIndex} className="school-calendar-agenda-detail">
            <h3>{activeMonth.label} <span>{activeMonth.year}</span></h3>
            {activeMonth.event ? (
              <p><span className="school-calendar-agenda-dot" />{activeMonth.eventDay} de {activeMonth.label.toLowerCase()} · {activeMonth.event}</p>
            ) : (
              <p>Sin hito destacado en este mes de ejemplo.</p>
            )}
          </div>
          <div
            className="school-calendar-progress"
            role="progressbar"
            aria-label="Avance del ciclo escolar de muestra"
            aria-valuemin={1}
            aria-valuemax={months.length}
            aria-valuenow={activeIndex + 1}
          >
            <span style={{ width: progress }} />
          </div>
          <div className="school-calendar-controls">
            <span>Recorre el ciclo</span>
            <div>
              <button type="button" onClick={() => moveMonth(-1)} aria-label="Mes anterior"><ChevronLeft size={17} /></button>
              <button type="button" onClick={() => moveMonth(1)} aria-label="Mes siguiente"><ChevronRight size={17} /></button>
            </div>
          </div>
        </aside>

        <div className="school-calendar-grid" aria-label="Meses del ciclo escolar de muestra">
          {months.map((item, index) => {
            const cells = getMonthDays(item.year, item.month);
            const selected = index === activeIndex;
            const monthName = `${item.label} ${item.year}`;
            const description = item.event ? `${monthName}: ${item.eventDay} de ${item.label.toLowerCase()}, ${item.event}` : monthName;

            return (
              <button
                className={`school-calendar-month${selected ? " is-active" : ""}`}
                type="button"
                key={`${item.year}-${item.month}`}
                onClick={() => setActiveIndex(index)}
                aria-label={description}
                aria-pressed={selected}
              >
                <span className="school-calendar-month-heading">{item.label}<span>{item.year}</span></span>
                <span className="school-calendar-days" aria-hidden="true">
                  {weekdays.map((day, weekdayIndex) => <span className="school-calendar-weekday" key={`${day}-${weekdayIndex}`}>{day}</span>)}
                  {cells.map((day, dayIndex) => (
                    <span
                      className={day === item.eventDay ? "school-calendar-date school-calendar-date--event" : "school-calendar-date"}
                      key={`${item.label}-${dayIndex}`}
                    >
                      {day ?? ""}
                    </span>
                  ))}
                </span>
                {item.event && <span className="school-calendar-event"><i aria-hidden="true" />{item.event}</span>}
              </button>
            );
          })}
        </div>
      </div>

      <footer className="school-calendar-note">
        <span><i aria-hidden="true" /> Hito ilustrativo</span>
        <p>Fechas de muestra; los cursos y grupos se confirman según disponibilidad.</p>
      </footer>
    </section>
  );
}
