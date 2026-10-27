"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Clock3, Search } from "lucide-react";
import type { Course } from "@/lib/course-types";

export function CourseCatalog({ courses }: { courses: Course[] }) {
  const [category, setCategory] = useState('Todos');
  const [query, setQuery] = useState('');
  const categories = ['Todos', ...new Set(courses.map(course => course.category))];
  const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es');
  const visible = courses.filter(course => (category === 'Todos' || category === course.category) && normalize(`${course.title} ${course.description}`).includes(normalize(query)));
  return <><div className="catalog-toolbar"><div className="filters" aria-label="Filtrar cursos">{categories.map(item => <button key={item} className={item === category ? 'filter active' : 'filter'} aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>)}</div><label className="search"><Search size={18}/><input aria-label="Buscar curso" value={query} onChange={e => setQuery(e.target.value)} placeholder="¿Qué quieres aprender?"/></label></div><p className="results-count" aria-live="polite">{visible.length} {visible.length === 1 ? 'curso disponible' : 'cursos disponibles'}</p><div className="course-grid">{visible.map(course => <Link key={course.id} href={`/cursos/${course.slug}/`} className="course-card"><div className="course-image" role="img" aria-label={course.imageAlt} style={{backgroundImage: `url("${course.image}")`}}><span>{course.isDemo ? 'PROGRAMA DE EJEMPLO' : course.modality}</span></div><div className="course-body"><span className="course-category">{course.category}</span><h3>{course.title}</h3><div className="course-footer"><span><Clock3 size={15}/>{course.duration}</span><span className="course-arrow"><ArrowUpRight size={20}/></span></div></div></Link>)}</div>{!visible.length && <p className="empty-state">No hay cursos que coincidan con tu búsqueda.</p>}</>;
}
