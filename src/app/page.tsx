import type { Metadata } from "next";
import { HomeClient } from "@/components/home-client";
import { getCourses } from "@/lib/courses";
import { canonical } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: canonical('/') } };

export default async function Home() {
  const courses = await getCourses();
  const featured = courses.filter(course => course.featured);
  return <HomeClient courses={(featured.length ? featured : courses).slice(0, 4)}/>;
}
