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
    name: "Volkswagen",
    logo: "/images/companies/volkswagen.webp",
    sector: "Sector automotriz",
    work: ["Trabajo en alturas", "Espacios confinados", "Primeros auxilios"],
  },
  {
    name: "Audi",
    logo: "/images/companies/audi.webp",
    sector: "Automotriz premium",
    work: ["Combate de incendios", "Brigadas de emergencia"],
  },
  {
    name: "Autotek",
    logo: "/images/companies/autotek.webp",
    sector: "Autopartes y estampado",
    work: ["Mantenimiento eléctrico", "Bloqueo y etiquetado (LOTO)"],
  },
  {
    name: "FFT México",
    logo: "/images/companies/fft.webp",
    sector: "Líneas de producción",
    work: ["Formación de instructores", "Seguridad en maquinaria"],
  },
  {
    name: "HCB Integración Industrial",
    logo: "/images/companies/hcb.webp",
    sector: "Integración industrial",
    work: ["Normatividad laboral", "Comisiones de seguridad e higiene"],
  },
  {
    name: "RS Automation México",
    logo: "/images/companies/rs-automation.webp",
    sector: "Robótica y automatización",
    work: ["Seguridad en celdas robotizadas", "Riesgo eléctrico"],
  },
];

