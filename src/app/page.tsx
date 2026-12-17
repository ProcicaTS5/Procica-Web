import type { Metadata } from "next";
import { HomeClient } from "@/components/home-client";
import { getCourses } from "@/lib/courses";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "PROCICA TS5 (PROCICATS5) | Cursos de Capacitación en Puebla",
  description: "PROCICA TS5, PROCICATS5 o Procica: cursos de capacitación y cursos normativos STPS con DC-3 en Puebla, brigadas de emergencia y escuela técnica presencial.",
  alternates: { canonical: canonical('/') },
};

export default async function Home() {
  const courses = await getCourses();
  const featured = courses.filter(course => course.featured);
  return <HomeClient courses={featured.length ? featured : courses}/>;
}
