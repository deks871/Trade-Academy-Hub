import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LessonReader from '@/components/academy/LessonReader';
import { getAllLessonsFlat, getLessonEntryBySlug } from '@/data/curriculum';

export function generateStaticParams() {
  return getAllLessonsFlat().map((lesson) => ({
    slug: lesson.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getLessonEntryBySlug(slug);
  if (!entry) {
    return { title: 'Materi Tidak Ditemukan — TradeAcademy' };
  }

  return {
    title: `${entry.lesson.title} — Akademi TradeAcademy`,
    description: entry.lesson.summary,
  };
}

export default async function AkademiLessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getLessonEntryBySlug(slug);

  if (!entry) {
    notFound();
  }

  return (
    <LessonReader
      module={entry.module}
      lesson={entry.lesson}
      prevLesson={entry.prevLesson}
      nextLesson={entry.nextLesson}
    />
  );
}
