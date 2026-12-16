"use client";

import { useState } from "react";
import { Clock3, Search } from "lucide-react";
import type { Course } from "@/lib/course-types";

const FILTERS = ["Todos", "Relevantes", "Normativos"] as const;

export function CourseCatalog({ courses }: { courses: Course[] }) {
  const [category, setCategory] = useState<string>("Todos");
  const [query, setQuery] = useState("");

  const normalize = (value: string) =>
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase("es");

  const visible = courses.filter((course) => {
    const matchesCategory =
      category === "Todos"
        ? true
        : category === "Relevantes"
          ? course.featured
          : category === "Normativos"
            ? Boolean(course.isNormative || course.category === "Normativos")
            : course.category === category;

    const matchesQuery = normalize(
      `${course.normCode || ""} ${course.title} ${course.duration}`
    ).includes(normalize(query));

    return matchesCategory && matchesQuery;
  }).sort((a, b) => {
    const aIsNormative = Boolean(a.isNormative || a.category === "Normativos");
    const bIsNormative = Boolean(b.isNormative || b.category === "Normativos");

    if (aIsNormative !== bIsNormative) return aIsNormative ? -1 : 1;

    if (aIsNormative && bIsNormative) {
      const aCode = a.normCode?.match(/NOM-(?:EM-)?(\d+)/i);
      const bCode = b.normCode?.match(/NOM-(?:EM-)?(\d+)/i);
      const aNumber = aCode ? Number(aCode[1]) : Number.POSITIVE_INFINITY;
      const bNumber = bCode ? Number(bCode[1]) : Number.POSITIVE_INFINITY;

      if (aNumber !== bNumber) return aNumber - bNumber;
    }

    return a.title.localeCompare(b.title, "es", { sensitivity: "base" });
  });

  return (
    <>
      <div className="catalog-toolbar">
        <div className="filters" aria-label="Filtrar cursos">
          {FILTERS.map((item) => (
            <button
              key={item}
              className={item === category ? "filter active" : "filter"}
              aria-pressed={item === category}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="search">
          <Search size={18} />
          <input
            aria-label="Buscar curso"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nombre o norma (ej. NOM-009, alturas, brigadas)..."
          />
        </label>
      </div>

      <p className="results-count" aria-live="polite">
        {visible.length} {visible.length === 1 ? "curso disponible" : "cursos disponibles"}
      </p>

      <div className="course-grid">
        {visible.map((course) => (
            <article key={course.id} className="course-card">
              <div
                className="course-image"
                role="img"
                aria-label={course.imageAlt}
                style={{ backgroundImage: `url("${course.image}")` }}
              />
              <div className="course-body">
                <h3>{course.title}</h3>
                <div className="course-footer">
                  <span>
                    <Clock3 size={15} aria-hidden="true" /> {course.duration}
                  </span>
                </div>
              </div>
            </article>
        ))}
      </div>

      {!visible.length && (
        <p className="empty-state">No hay cursos que coincidan con tu búsqueda.</p>
      )}
    </>
  );
}
