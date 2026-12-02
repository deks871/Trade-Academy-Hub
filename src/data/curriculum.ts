export * from './curriculumTypes';
import { MODULES_1_TO_2 } from './curriculumModules1to2';
import { MODULES_3_TO_5 } from './curriculumModules3to5';
import type { CurriculumLesson, CurriculumModule } from './curriculumTypes';

export const IDX_CURRICULUM: CurriculumModule[] = [
  ...MODULES_1_TO_2,
  ...MODULES_3_TO_5,
];

export interface FlatLessonEntry {
  module: CurriculumModule;
  lesson: CurriculumLesson;
  prevLesson: CurriculumLesson | null;
  nextLesson: CurriculumLesson | null;
}

export function getAllLessonsFlat(): CurriculumLesson[] {
  return IDX_CURRICULUM.flatMap((mod) => mod.lessons);
}

export function getLessonEntryBySlug(slug: string): FlatLessonEntry | null {
  const flat = getAllLessonsFlat();
  const idx = flat.findIndex((item) => item.slug === slug);
  if (idx === -1) return null;

  const lesson = flat[idx];
  const foundModule =
    IDX_CURRICULUM.find((m) => m.lessons.some((l) => l.id === lesson.id)) ??
    IDX_CURRICULUM[0];

  return {
    module: foundModule,
    lesson,
    prevLesson: idx > 0 ? flat[idx - 1] : null,
    nextLesson: idx < flat.length - 1 ? flat[idx + 1] : null,
  };
}
