import { learningPaths } from '../../content/learningPaths';
import { publishedLessons, threatBySlug, threats } from '../../content/threats';
import type { LearningProgress, ProgressActivity } from '../../services/progress';

export interface ProgressGroup {
  slug?: string;
  name: string;
  total: number;
  completed: number;
  explored: number;
  progressed: number;
  percentage: number;
}

export interface ProgressSummary {
  total: number;
  completed: number;
  remaining: number;
  exploredTotal: number;
  explored: number;
  unexplored: number;
  totalItems: number;
  progressed: number;
  percentage: number;
  inProgress: number;
  continueSlug: string | null;
  byCategory: ProgressGroup[];
  byPath: ProgressGroup[];
  recentActivity: { event: ProgressActivity; title: string }[];
}

export function summarizeProgress(progress: LearningProgress): ProgressSummary {
  const lessonIds = new Set(publishedLessons.map((lesson) => lesson.slug));
  const overviewIds = new Set(threats.filter((item) => item.status === 'overview').map((item) => item.slug));
  const completedIds = new Set(progress.completed.map((item) => item.slug).filter((slug) => lessonIds.has(slug)));
  const exploredIds = new Set(progress.explored.map((item) => item.slug).filter((slug) => overviewIds.has(slug)));
  const doneIds = new Set([...completedIds, ...exploredIds]);
  const viewedIds = new Set(progress.activity.filter((event) => event.type === 'viewed').map((event) => event.slug));
  const total = lessonIds.size;
  const exploredTotal = overviewIds.size;
  const totalItems = total + exploredTotal;
  const progressed = doneIds.size;
  const groups = (slugs: string[], name: string, slug?: string): ProgressGroup => {
    const groupLessons = slugs.filter((itemSlug) => lessonIds.has(itemSlug));
    const groupOverviews = slugs.filter((itemSlug) => overviewIds.has(itemSlug));
    const groupDone = groupLessons.filter((itemSlug) => completedIds.has(itemSlug)).length;
    const groupExplored = groupOverviews.filter((itemSlug) => exploredIds.has(itemSlug)).length;
    const count = groupLessons.length + groupOverviews.length;
    return {
      ...(slug ? { slug } : {}), name, total: count,
      completed: groupDone, explored: groupExplored, progressed: groupDone + groupExplored,
      percentage: count ? Math.round(((groupDone + groupExplored) / count) * 100) : 0,
    };
  };
  const byCategory = [...new Set(threats.map((item) => item.category))].map((category) =>
    groups(threats.filter((item) => item.category === category).map((item) => item.slug), category));
  const byPath = learningPaths.map((path) => groups(path.topicSlugs, path.name, path.slug));
  const continueSlug = progress.activity
    .filter((event) => event.type === 'viewed' && !doneIds.has(event.slug))
    .map((event) => event.slug)[0]
    ?? publishedLessons.find((lesson) => !completedIds.has(lesson.slug))?.slug
    ?? threats.find((item) => overviewIds.has(item.slug) && !exploredIds.has(item.slug))?.slug
    ?? null;
  const recentActivity = progress.activity.slice(0, 8).flatMap((event) => {
    const lesson = threatBySlug(event.slug);
    return lesson ? [{ event, title: lesson.name }] : [];
  });

  return {
    total,
    completed: completedIds.size,
    remaining: Math.max(0, total - completedIds.size),
    exploredTotal,
    explored: exploredIds.size,
    unexplored: Math.max(0, exploredTotal - exploredIds.size),
    totalItems,
    progressed,
    percentage: totalItems ? Math.round((progressed / totalItems) * 100) : 0,
    inProgress: threats.filter((item) => viewedIds.has(item.slug) && !doneIds.has(item.slug)).length,
    continueSlug,
    byCategory,
    byPath,
    recentActivity,
  };
}
