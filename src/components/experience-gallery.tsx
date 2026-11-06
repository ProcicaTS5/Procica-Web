"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Building2, GraduationCap, MapPin, X } from "lucide-react";
import { gallery } from "@/data/experience";

export function ExperienceGallery() {
  const companies = ["Todas", ...new Set(gallery.map((item) => item.company))];
  const [filter, setFilter] = useState("Todas");
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const visible = gallery.filter((item) => filter === "Todas" || item.company === filter);
  const current = open !== null ? visible[open] : null;

  useEffect(() => {
    if (open !== null) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);

  const step = (dir: number) =>
    setOpen((i) => (i === null ? i : (i + dir + visible.length) % visible.length));

  return (
    <>
      <div className="filters gallery-filters" aria-label="Filtrar por empresa">
        {companies.map((name) => (
          <button
            key={name}
            className={filter === name ? "filter active" : "filter"}
            aria-pressed={filter === name}
            onClick={() => {
              setFilter(name);
              setOpen(null);
            }}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="xp-gallery">
        {visible.map((item, index) => (
          <button key={item.id} className="xp-photo" onClick={() => setOpen(index)}>
            <div className="xp-photo-img" style={{ backgroundImage: `url("${item.image}")` }} />
            <div className="xp-photo-info">
              <span className="xp-photo-company">
                <Building2 size={13} /> {item.company}
              </span>
              <strong>{item.course}</strong>
              <small>
                <MapPin size={12} /> {item.location} · {item.date}
              </small>
            </div>
          </button>
        ))}
      </div>

      <p className="catalog-note">
        Fotografías ilustrativas. Se sustituirán por la evidencia real de cada capacitación.
      </p>

      <dialog
        ref={dialog}
        className="evidence-dialog"
        onCancel={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(null);
        }}
      >
        {current && (
          <>
            <button className="evidence-close" onClick={() => setOpen(null)} aria-label="Cerrar">
              <X />
            </button>
            <div className="evidence-large" style={{ backgroundImage: `url("${current.image}")` }} />
            <div className="evidence-detail">
              <p className="eyebrow">{current.company.toUpperCase()}</p>
              <h3>{current.course}</h3>
              <p>{current.description}</p>
              <div className="xp-dialog-meta">
                <span>
                  <GraduationCap size={15} /> {current.course}
                </span>
                <span>
                  <Building2 size={15} /> {current.company}
                </span>
                <span>
                  <MapPin size={15} /> {current.location} · {current.date}
                </span>
              </div>
              <div className="gallery-controls">
                <button onClick={() => step(-1)} aria-label="Foto anterior">
                  <ArrowLeft size={18} />
                </button>
                <span>
                  {(open ?? 0) + 1} / {visible.length}
                </span>
                <button onClick={() => step(1)} aria-label="Foto siguiente">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}

