import { ShieldCheck, Wrench, Flame } from "lucide-react";
// Provisional content for design review; replace before public release.
export const courses = [
    { title: "Seguridad en trabajos en altura", category: "Seguridad industrial", duration: "8 horas", image: "photo-1504307651254-35680f356dfd", description: "Reconoce riesgos, conoce el equipo de protección y practica procedimientos para trabajar con mayor seguridad en altura." },
    { title: "Prevención y combate de incendios", category: "Seguridad industrial", duration: "8 horas", image: "photo-1518709268805-4e9042af9f23", description: "Identifica riesgos de incendio y conoce los principios de prevención, uso de extintores y respuesta ante emergencias." },
    { title: "Mantenimiento eléctrico industrial", category: "Formación técnica", duration: "16 horas", image: "photo-1581092921461-eab62e97a780", description: "Explora conceptos de diagnóstico, mantenimiento y prácticas de seguridad para instalaciones eléctricas industriales." },
    { title: "Introducción a la normatividad laboral", category: "Normatividad", duration: "6 horas", image: "photo-1454165804606-c3d57bc86b40", description: "Conoce conceptos básicos de seguridad y salud en el trabajo y su aplicación en las actividades de tu organización." },
];
export const categories = ["Todos", "Seguridad industrial", "Formación técnica", "Normatividad"];
export const areas = [{ icon: ShieldCheck, title: "Seguridad industrial", text: "Prevención de riesgos, protección personal y respuesta ante emergencias." }, { icon: Wrench, title: "Formación técnica", text: "Habilidades para operadores, técnicos y supervisores de la industria." }, { icon: Flame, title: "Normatividad", text: "Talleres para comprender las disposiciones aplicables a tu sector." }];
