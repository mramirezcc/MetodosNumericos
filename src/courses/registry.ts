import { investigacionOperacionesCourse } from './investigacion-operaciones';
import { metodosNumericosCourse } from './metodos-numericos';
import type { CourseDefinition, TopicDefinition } from './types';

export const COURSES: CourseDefinition[] = [
  metodosNumericosCourse,
  investigacionOperacionesCourse,
];

export function getCourseBySlug(slug: string): CourseDefinition | undefined {
  return COURSES.find((course) => course.slug === slug);
}

export function getTopicBySlug(
  courseSlug: string,
  topicSlug: string
): { course: CourseDefinition; unitTitle: string; topic: TopicDefinition } | undefined {
  const course = getCourseBySlug(courseSlug);
  if (!course) return undefined;

  for (const unit of course.units) {
    const topic = unit.topics.find((t) => t.slug === topicSlug);
    if (topic) {
      return { course, unitTitle: unit.title, topic };
    }
  }
  return undefined;
}
