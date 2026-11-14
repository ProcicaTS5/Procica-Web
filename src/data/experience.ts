// Contenido de ejemplo para la página de Experiencia.
// Sustituir fotos, cursos y empresas por la evidencia real proporcionada por PROCICATS5.

const unsplash = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=85`;

export type GalleryItem = {
  id: string;
  image: string;
  course: string;
  company: string;
  location: string;
  date: string;
  description: string;
};

export const gallery: GalleryItem[] = [
  {
    id: "g1",
    image: unsplash("photo-1504307651254-35680f356dfd"),
    course: "Trabajo en alturas",
    company: "Volkswagen",
    location: "Puebla, Pue.",
    date: "2026",
    description: "Práctica de ascenso, anclaje y uso de arnés en estructura de planta.",
  },
  {
    id: "g2",
    image: unsplash("photo-1518709268805-4e9042af9f23"),
    course: "Prevención y combate de incendios",
    company: "Audi",
    location: "San José Chiapa, Pue.",
    date: "2026",
    description: "Uso de extintores y coordinación de brigadas ante conato de incendio.",
  },
  {
    id: "g3",
    image: unsplash("photo-1581092921461-eab62e97a780"),
    course: "Mantenimiento eléctrico industrial",
    company: "Autotek",
    location: "Puebla, Pue.",
    date: "2025",
    description: "Diagnóstico de tableros y procedimiento de bloqueo y etiquetado (LOTO).",
  },
  {
    id: "g4",
    image: unsplash("photo-1524178232363-1fb2b075b655"),
    course: "Formación de instructores",
    company: "FFT México",
    location: "Puebla, Pue.",
    date: "2025",
    description: "Sesión participativa para instructores internos de línea de producción.",
  },
  {
    id: "g5",
    image: unsplash("photo-1454165804606-c3d57bc86b40"),
    course: "Normatividad laboral",
    company: "HCB Integración Industrial",
    location: "Tlaxcala, Tlax.",
    date: "2025",
    description: "Taller de obligaciones normativas y documentación de seguridad.",
  },
  {
    id: "g6",
    image: unsplash("photo-1516321318423-f06f85e504b3"),
    course: "Seguridad en celdas robotizadas",
    company: "RS Automation México",
    location: "Puebla, Pue.",
    date: "2024",
    description: "Protocolos de seguridad para interacción con celdas y sistemas automatizados.",
  },
];

export type CompanyWork = {
  name: string;
  logo: string;
  sector: string;
  work: string[];
};

export const companyWork: CompanyWork[] = [
  {
    name: "Bachoco",
    logo: "/images/companies/bachoco.webp",
    sector: "Industria avícola y alimentos",
    work: ["Seguridad en procesos productivos", "Manejo de extintores", "Trabajos en altura"],
  },
  {
    name: "Driscoll's",
    logo: "/images/companies/driscolls.webp",
    sector: "Agroindustria y producción de berries",
    work: ["Primeros auxilios", "Formación de brigadas de emergencia", "NOM-017 EPP"],
  },
  {
    name: "Resirene",
    logo: "/images/companies/resirene.webp",
    sector: "Industria petroquímica y polímeros",
    work: ["Espacios confinados NOM-033", "Seguridad en corte y soldadura", "Prevención de incendios"],
  },
  {
    name: "SARO",
    logo: "/images/companies/saro.webp",
    sector: "Automatización y robótica",
    work: ["Seguridad eléctrica NOM-029", "Bloqueo y etiquetado (LOTO)", "Brigadas multifuncionales"],
  },
  {
    name: "Regio Gas Central",
    logo: "/images/companies/regio-gas-central.webp",
    sector: "Distribución de gas LP y energía",
    work: ["Combate de incendios", "Manejo de emergencias con gas", "Evacuación"],
  },
  {
    name: "HARBEnit",
    logo: "/images/companies/harbenit.webp",
    sector: "Estructuras metálicas y construcción",
    work: ["Trabajos en altura NOM-009", "Corte y soldadura NOM-027", "Ergonomía NOM-036"],
  },
  {
    name: "TAVIMSA",
    logo: "/images/companies/tavimsa.webp",
    sector: "Mantenimiento industrial y maquinados",
    work: ["Mantenimiento eléctrico", "Riesgos en maquinaria", "Primeros auxilios"],
  },
];

