"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X, Expand, Pause, Play } from "lucide-react";
import Image from "next/image";

const companies = [
  { name: "Volkswagen", logo: "/images/companies/volkswagen.jpg", width: 600, height: 600, variant: "volkswagen" },
  { name: "Audi", logo: "/images/companies/audi.jpg", width: 512, height: 512, variant: "audi" },
  { name: "Autotek", logo: "/images/companies/autotek.jpg", width: 160, height: 85, variant: "autotek" },
  { name: "FFT México", logo: "/images/companies/fft.webp", width: 3508, height: 1476, variant: "fft" },
  { name: "HCB Integración Industrial", logo: "/images/companies/hcb.jpg", width: 200, height: 200, variant: "hcb" },
  { name: "RS Automation México", logo: "/images/companies/rs-automation.jpg", width: 200, height: 200, variant: "rs" },
];
const sessions = [
  { title: "El conocimiento se comparte.", category: "FORMACIÓN EN EQUIPO", photo: "photo-1524178232363-1fb2b075b655", text: "Sesiones participativas para compartir ideas y desarrollar habilidades en equipo." },
  { title: "La práctica hace la diferencia.", category: "APRENDIZAJE EN CAMPO", photo: "photo-1504307651254-35680f356dfd", text: "Preparación enfocada en los desafíos del entorno de trabajo." },
  { title: "Más preparación, mejores decisiones.", category: "DESARROLLO PROFESIONAL", photo: "photo-1516321318423-f06f85e504b3", text: "Espacios para aprender, resolver dudas y conectar la teoría con la práctica." },
];

function CompanyMark({ company }: { company: (typeof companies)[number] }) {
  return <Image className={`company-brand-image company-brand-${company.variant}`} src={company.logo} alt={`Logotipo de ${company.name}`} width={company.width} height={company.height} />;
}

export function ExperienceSection() {
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  useEffect(() => {
    if (selected !== null) dialog.current?.showModal();
    else dialog.current?.close();
  }, [selected]);
  function move(direction: number) {
    const element = track.current;
    if (!element) return;
    const animation = element.querySelector(".company-belt")?.getAnimations()[0];
    if (animation) {
      const duration = Number(animation.effect?.getTiming().duration) || 36000;
      animation.currentTime = ((Number(animation.currentTime) + direction * duration / companies.length / 2) % duration + duration) % duration;
    } else {
      element.scrollBy({ left: direction * 240, behavior: "instant" });
    }
  }
  return (
    <section className="experience-section" id="experiencia" aria-labelledby="experience-title">
      <div className="container">
        <div className="section-heading">
          <div><p className="eyebrow">EXPERIENCIA QUE SE VE</p><h2 id="experience-title">De persona a persona.<br /><span>De equipo a equipo.</span></h2></div>
          <div className="experience-intro"><p>Un espacio para mostrar las empresas y los equipos que han formado parte de nuestra historia.</p><span className="sample-tag">Propuesta de contenido · Relaciones por confirmar</span></div>
        </div>
        <div className="company-heading"><span>EMPRESAS Y SECTORES · MARCAS DE REFERENCIA</span><div className="carousel-controls"><button className="carousel-play" onClick={() => setPaused(!paused)} aria-label={paused ? "Reanudar carrusel" : "Pausar carrusel"} aria-pressed={paused}>{paused ? <Play size={16}/> : <Pause size={16}/>}</button><button onClick={() => move(-1)} aria-label="Ver empresas anteriores" aria-controls="company-track"><ArrowLeft size={18}/></button><button onClick={() => move(1)} aria-label="Ver siguientes empresas" aria-controls="company-track"><ArrowRight size={18}/></button></div></div>
        <div className={paused ? "company-marquee is-paused" : "company-marquee"} id="company-track" ref={track} role="region" aria-label="Carrusel animado de marcas de referencia" tabIndex={0}>
          <div className="company-belt">
            {[0, 1].map(copy => <div className="company-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {companies.map((company, index) => <div className="company-logo" data-brand={company.name} key={company.name}><span className="company-index">0{index + 1}</span><CompanyMark company={company}/><span className="company-card-line"/></div>)}
            </div>)}
          </div>
        </div>
        <div className="company-meta"><span><span className="carousel-live-dot"/> CONEXIONES QUE IMPULSAN EL APRENDIZAJE</span><span>06 MARCAS · RELACIONES POR CONFIRMAR</span></div>
        <p className="experience-disclaimer">Logotipos de las marcas Volkswagen, Audi, Autotek, FFT, HCB y RS Automation. Las relaciones comerciales o de capacitación con PROCICATS5 están pendientes de confirmación.</p>
        <div className="evidence-heading"><div><p className="eyebrow">EL APRENDIZAJE EN ACCIÓN</p><h3>Historias que se construyen<br />en cada capacitación.</h3></div><p>Aquí integraremos fotografías reales de los cursos,<br />las prácticas y las personas que los hacen posibles.</p></div>
        <div className="evidence-grid">{sessions.map((session, index) => <button className="evidence-card" key={session.title} onClick={() => setSelected(index)} aria-label={`Ampliar imagen de referencia: ${session.title}`}><div className="evidence-photo" style={{ backgroundImage: `url(https://images.unsplash.com/${session.photo}?auto=format&fit=crop&w=1000&q=85)` }}><span className="reference-badge">IMAGEN DE REFERENCIA</span><span className="evidence-expand"><Expand size={18}/></span></div><div className="evidence-caption"><span>{session.category}</span><h4>{session.title}</h4><ArrowUpRight size={20}/></div></button>)}</div>
        <p className="catalog-note">Las fotografías son ilustrativas de Unsplash y no documentan cursos impartidos por PROCICATS5. Se sustituirán por evidencia proporcionada por la empresa.</p>
      </div>
      <dialog ref={dialog} className="evidence-dialog" aria-labelledby="evidence-title" onCancel={() => setSelected(null)} onClick={event => { if (event.target === event.currentTarget) setSelected(null); }}>
        {selected !== null && <><button className="evidence-close" onClick={() => setSelected(null)} aria-label="Cerrar fotografía"><X/></button><div className="evidence-large" role="img" aria-label={`Imagen ilustrativa: ${sessions[selected].title}`} style={{ backgroundImage: `url(https://images.unsplash.com/${sessions[selected].photo}?auto=format&fit=crop&w=1600&q=85)` }}/><div className="evidence-detail"><p className="eyebrow">IMAGEN DE REFERENCIA · NO ES EVIDENCIA REAL</p><h3 id="evidence-title">{sessions[selected].title}</h3><p>{sessions[selected].text}</p><div className="gallery-controls"><button onClick={() => setSelected((selected + sessions.length - 1) % sessions.length)} aria-label="Fotografía anterior"><ArrowLeft size={18}/></button><span aria-live="polite">{selected + 1} / {sessions.length}</span><button onClick={() => setSelected((selected + 1) % sessions.length)} aria-label="Fotografía siguiente"><ArrowRight size={18}/></button></div></div></>}
      </dialog>
    </section>
  );
}
