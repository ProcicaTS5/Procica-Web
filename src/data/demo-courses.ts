import type { Course } from "@/lib/course-types";

const shared = {
  modality: "Presencial · Modalidad de ejemplo",
  audience: "Personal operativo, supervisores y responsables de seguridad. Perfil de ejemplo por confirmar.",
  objectives: ["Identificar los riesgos relacionados con la actividad.", "Reconocer medidas de prevención y protección.", "Relacionar los conocimientos con situaciones del entorno laboral."],
  requirements: ["Requisitos de ingreso y equipo necesario por confirmar con la empresa."],
  certificate: "Tipo de constancia, condiciones de evaluación y requisitos de emisión por confirmar. Esta demostración no acredita una certificación.",
  featured: true,
  isDemo: true,
};

export const demoCourses: Course[] = [
  { ...shared, id: "demo-alturas", slug: "trabajo-en-alturas", title: "Capacitación para trabajo en alturas", category: "Seguridad industrial", duration: "8 horas", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85", imageAlt: "Imagen de referencia de un entorno de trabajo industrial", description: "Reconoce riesgos, conoce el equipo de protección y explora procedimientos para trabajar con mayor seguridad en altura.", syllabus: ["Identificación de riesgos en trabajos en altura", "Equipo de protección y sistemas de seguridad", "Inspección previa y preparación del área", "Principios de respuesta ante emergencias"] },
  { ...shared, id: "demo-incendios", slug: "combate-de-incendios", title: "Prevención y combate de incendios", category: "Seguridad industrial", duration: "8 horas", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=85", imageAlt: "Fotografía de referencia para capacitación en prevención", description: "Identifica riesgos de incendio y conoce los principios de prevención, uso de extintores y respuesta ante emergencias.", syllabus: ["Principios del fuego y prevención", "Identificación de equipos de respuesta", "Uso de extintores: fundamentos", "Procedimientos de actuación y evacuación"] },
  { ...shared, id: "demo-electricidad", slug: "mantenimiento-electrico-industrial", title: "Mantenimiento eléctrico industrial", category: "Formación técnica", duration: "16 horas", image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=85", imageAlt: "Fotografía ilustrativa de actividades técnicas industriales", description: "Explora conceptos de diagnóstico, mantenimiento y prácticas de seguridad para instalaciones eléctricas industriales.", syllabus: ["Fundamentos de instalaciones industriales", "Herramientas y diagnóstico", "Mantenimiento preventivo", "Seguridad en las tareas de mantenimiento"] },
  { ...shared, id: "demo-normatividad", slug: "normatividad-laboral", title: "Introducción a la normatividad laboral", category: "Normatividad", duration: "6 horas", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85", imageAlt: "Fotografía ilustrativa de una sesión de trabajo", description: "Conoce conceptos básicos de seguridad y salud en el trabajo y su aplicación en las actividades de tu organización.", syllabus: ["Introducción al marco normativo", "Obligaciones y responsabilidades", "Documentación y seguimiento", "Aplicación en el entorno de trabajo"] },
];
