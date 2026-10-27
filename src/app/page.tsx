"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowRight, ShieldCheck, HardHat, Check, Menu, X, Clock3, Users, MapPin, Mail, Phone, Search, GraduationCap } from "lucide-react";
import { courses, categories, areas } from "@/data/demo-content";
import { ExperienceSection } from "@/components/experience-section";
const photo = (id: string, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
export default function Home() {
    const [menu, setMenu] = useState(false);
    const [category, setCategory] = useState("Todos");
    const [query, setQuery] = useState("");
    const [selected, setSelected] = useState<(typeof courses)[number] | null>(null);
    const dialog = useRef<HTMLDialogElement>(null);
    useEffect(() => { if (selected)
        dialog.current?.showModal();
    else
        dialog.current?.close(); }, [selected]);
    const visible = courses.filter(course => (category === "Todos" || course.category === category) && course.title.toLocaleLowerCase("es").includes(query.toLocaleLowerCase("es")));
    return (<>
      <div className="preview-bar">PROPUESTA VISUAL <span>Una primera mirada al futuro de PROCICATS5 · Contenido de ejemplo</span></div>
      <header className="header">
        <div className="container nav">
          <a className="wordmark" href="#inicio" aria-label="PROCICATS5, inicio"><span className="brand-icon"><HardHat size={26}/></span><span>PROCICA<span className="brand-red">TS5</span><small>CAPACITACIÓN QUE TRANSFORMA</small></span></a>
          <button className="menu-toggle" onClick={() => setMenu(!menu)} aria-label={menu ? "Cerrar menú" : "Abrir menú"} aria-expanded={menu}>{menu ? <X /> : <Menu />}</button>
          <nav className={menu ? "nav-links open" : "nav-links"} aria-label="Navegación principal">
            {[["Nosotros", "nosotros"], ["Experiencia", "experiencia"], ["Capacitaciones", "cursos"], ["Nuestra escuela", "escuela"]].map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>)}
            <a className="button button-small" href="#contacto" onClick={() => setMenu(false)}>Hablemos de tu capacitación <ArrowUpRight size={16}/></a>
          </nav>
        </div>
      </header>
      <main>
        <section className="hero" id="inicio">
          <div className="hero-image" style={{ backgroundImage: `url(${photo("photo-1504307651254-35680f356dfd", 1800)})` }}/>
          <div className="container hero-content">
            <p className="eyebrow light"><span /> CONOCIMIENTO QUE SE PONE EN PRÁCTICA</p>
            <h1>El siguiente nivel<br />de tu equipo<br />empieza <em>aquí.</em></h1>
            <p className="hero-description">Capacitación industrial para trabajar con seguridad, desarrollar habilidades y construir un mejor futuro.</p>
            <div className="hero-buttons"><a className="button" href="#cursos">Explorar capacitaciones <ArrowUpRight size={18}/></a><a className="button button-outline" href="#contacto">Capacitar a mi empresa <ArrowRight size={18}/></a></div>
            <div className="hero-bottom"><span><ShieldCheck size={19}/> Seguridad en cada aprendizaje</span><span><Users size={19}/> Personas mejor preparadas</span></div>
          </div>
          <div className="hero-caption"><span className="orange-dot"/> DE LA TEORÍA AL CAMPO DE TRABAJO</div>
        </section>
        <div className="trust-strip"><div className="container trust-grid"><div><strong>110</strong><span>Cursos de capacitación<small>Oferta indicada por la empresa</small></span></div><div><HardHat /><span>Enfoque práctico<small>Aprender para aplicar</small></span></div><div><Users /><span>A tu medida<small>Personas y organizaciones</small></span></div><div><GraduationCap /><span>Modalidades flexibles<small>Según el programa disponible</small></span></div></div></div>
        <section className="section container about" id="nosotros">
          <div className="about-art"><div className="about-photo" role="img" aria-label="Fotografía ilustrativa de un entorno industrial" style={{ backgroundImage: `url(${photo("photo-1581092921461-eab62e97a780")})` }}/><div className="photo-label"><span>EL MOTOR DE LA INDUSTRIA</span><strong>Son las personas.</strong><ArrowUpRight /></div><span className="photo-note">Fotografía de referencia · No corresponde a las instalaciones</span></div>
          <div className="about-copy"><p className="eyebrow">SOMOS PROCICATS5</p><h2>Preparar personas.<br /><span>Impulsar empresas.</span></h2><p>Creemos que la capacitación es una inversión en lo más importante de una organización: su gente.</p><p>Acompañamos a empresas y profesionales con soluciones de capacitación industrial enfocadas en seguridad, productividad y desarrollo de habilidades.</p><div className="check-list"><span><Check /> Programas alineados a las necesidades de tu equipo</span><span><Check /> Conocimiento aplicado a situaciones de trabajo</span><span><Check /> Seguridad y aprendizaje como punto de partida</span></div><a className="text-link" href="#contacto">Conversemos sobre tus objetivos <ArrowRight size={18}/></a></div>
        </section>
        <ExperienceSection />
        <section className="areas-section"><div className="container"><div className="section-heading"><div><p className="eyebrow">UNA META. MUCHAS FORMAS DE CRECER.</p><h2>Habilidades que hacen<br />la diferencia.</h2></div><p>Formación para los retos de hoy.<br />Herramientas para las oportunidades de mañana.</p></div><div className="areas-grid">{areas.map(({ icon: Icon, title, text }, index) => <a href="#cursos" key={title} className="area-card" onClick={() => { setCategory(title); setQuery(""); }}><div className="area-top"><Icon size={32}/><span>0{index + 1}</span></div><h3>{title}</h3><p>{text}</p><span className="area-link">Explorar área <ArrowUpRight size={20}/></span></a>)}</div></div></section>
        <section className="section container" id="cursos"><div className="section-heading"><div><p className="eyebrow">ENCUENTRA TU SIGUIENTE PASO</p><h2>Aprende hoy.<br /><span>Hazlo mejor mañana.</span></h2></div><p>Una muestra de cómo se verá nuestro catálogo.<br /><strong className="sample-tag">Cursos y duraciones ilustrativos</strong></p></div><div className="catalog-toolbar"><div className="filters" aria-label="Filtrar cursos">{categories.map(item => <button key={item} className={category === item ? "filter active" : "filter"} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}</div><label className="search"><Search size={18}/><input aria-label="Buscar capacitación" placeholder="¿Qué quieres aprender?" value={query} onChange={e => setQuery(e.target.value)}/></label></div><div className="course-grid">{visible.map(course => <button key={course.title} className="course-card" onClick={() => setSelected(course)}><div className="course-image" style={{ backgroundImage: `url(${photo(course.image, 600)})` }}><span>PROGRAMA DE EJEMPLO</span></div><div className="course-body"><span className="course-category">{course.category}</span><h3>{course.title}</h3><div className="course-footer"><span><Clock3 size={15}/> {course.duration}</span><span className="course-arrow"><ArrowUpRight size={20}/></span></div></div></button>)}</div>{visible.length === 0 && <p className="empty-state">No encontramos coincidencias. Prueba otra búsqueda o categoría.</p>}<p className="catalog-note">Este catálogo es demostrativo. Temarios, duración, modalidades y constancias están por confirmar con la empresa.</p></section>
        <section className="school-section" id="escuela"><div className="container school-grid"><div><p className="eyebrow light">UN NUEVO ESPACIO PARA CRECER</p><h2>El conocimiento<br />también necesita<br /><em>un lugar.</em></h2><p>Estamos preparando el siguiente capítulo: una escuela presencial para conectar el aprendizaje con la práctica.</p><a href="#contacto" className="button button-white">Quiero saber más <ArrowUpRight size={18}/></a><small>Ubicación, instalaciones y fecha de apertura por confirmar.</small></div><div className="school-visual"><div className="school-photo" role="img" aria-label="Fotografía ilustrativa de un espacio de aprendizaje" style={{ backgroundImage: `url(${photo("photo-1524178232363-1fb2b075b655")})` }}/><div className="school-stamp"><GraduationCap size={32}/><strong>Aprender.<br />Practicar.<br />Avanzar.</strong></div><span className="school-photo-note">Imagen de referencia</span></div></div></section>
        <section className="section container contact-section" id="contacto"><div><p className="eyebrow">EL PRIMER PASO ES CONVERSAR</p><h2>Tu equipo tiene potencial.<br /><span>Hagámoslo crecer.</span></h2><p>Cuéntanos qué necesita tu empresa y encontremos juntos una capacitación que haga la diferencia.</p></div><div className="contact-card"><h3>Hablemos de capacitación</h3><p>Datos de contacto proporcionados en la presentación de la empresa.</p><a className="contact-row" href="https://wa.me/522227091535" target="_blank" rel="noreferrer"><Phone /><span><small>WHATSAPP</small>222 709 1535</span><ArrowUpRight /></a><a className="contact-row" href="mailto:julio.tapia@procicats5.com.mx"><Mail /><span><small>CORREO ELECTRÓNICO</small>julio.tapia@procicats5.com.mx</span><ArrowUpRight /></a><div className="contact-row"><MapPin /><span><small>ESCUELA PRESENCIAL</small>Ubicación próximamente</span></div></div></section>
      </main>
      <footer className="footer"><div className="container footer-top"><a className="footer-brand" href="#inicio">PROCICA<span>TS5</span><small>CAPACITACIÓN QUE TRANSFORMA</small></a><p>Más preparación.<br />Más posibilidades.</p><a href="#inicio">Volver al inicio <ArrowUpRight size={18}/></a></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} PROCICATS5 · Propuesta de diseño</span><span>Identidad gráfica provisional · Fotografías de Unsplash</span></div></footer>
      <dialog ref={dialog} className="course-dialog" aria-labelledby="course-title" onCancel={() => setSelected(null)} onClick={e => { if (e.target === e.currentTarget)
        setSelected(null); }}>{selected && <div className="dialog-content"><button className="dialog-close" onClick={() => setSelected(null)} aria-label="Cerrar detalle"><X /></button><p className="eyebrow">PROGRAMA ILUSTRATIVO</p><h2 id="course-title">{selected.title}</h2><p>{selected.description}</p><div className="dialog-details"><span><Clock3 size={18}/> {selected.duration} de ejemplo</span><span><ShieldCheck size={18}/> {selected.category}</span></div><p className="catalog-note">Esta ficha muestra el diseño propuesto. El temario, precio, modalidad y requisitos de constancia se definirán con PROCICATS5.</p><a href="#contacto" className="button" onClick={() => setSelected(null)}>Solicitar información <ArrowRight size={18}/></a></div>}</dialog>
    </>);
}
