import { cache } from "react";
import { demoCourses } from "@/data/demo-courses";
import type { Course } from "./course-types";

export const getCourses = cache(async (): Promise<Course[]> => {
  return demoCourses;
});

export async function getCourse(slug: string): Promise<Course | undefined> {
  const courses = await getCourses();
  return courses.find((course) => course.slug === slug);
}
