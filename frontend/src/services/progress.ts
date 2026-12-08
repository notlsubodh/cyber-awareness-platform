import { useSyncExternalStore } from 'react';
import { publishedLessons, threatBySlug, threats } from '../content/threats';

export type ProgressActivity = {
  type: 'viewed' | 'completed' | 'explored';
  slug: string;
  at: string;
};

export interface LearningProgress {
  version: 2;
  completed: { slug: string; at: string | null }[];
  explored: { slug: string; at: string | null }[];
  bookmarks: string[];
  activity: ProgressActivity[];
}

const STORAGE_KEY = 'cyberlens-progress-v2';
const PREVIOUS_STORAGE_KEY = 'cyberlens-progress-v1';
const LEGACY_STORAGE_KEY = 'cyberlens-progress';
const knownSlugs = new Set(threats.map((item) => item.slug));
const eligibleSlugs = new Set(publishedLessons.map((item) => item.slug));
const overviewSlugs = new Set(threats.filter((item) => item.status === 'overview').map((item) => item.slug));
const emptyProgress = (): LearningProgress => ({ version: 2, completed: [], explored: [], bookmarks: [], activity: [] });
const listeners = new Set<() => void>();
let persistenceAvailable = true;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function uniqueKnownSlugs(value: unknown, allowed = knownSlugs): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((slug): slug is string => typeof slug === 'string' && allowed.has(slug)))];
}

function normalizeRecords(value: unknown, allowed: Set<string>): { slug: string; at: string | null }[] {
  if (!Array.isArray(value)) return [];
  const records = value.flatMap((item) => {
    if (!isRecord(item) || typeof item.slug !== 'string' || !allowed.has(item.slug)) return [];
    const at = typeof item.at === 'string' && !Number.isNaN(Date.parse(item.at)) ? item.at : null;
    return [{ slug: item.slug, at }];
  });
  return [...new Map(records.map((item) => [item.slug, item])).values()];
}

function normalizeProgress(value: unknown): LearningProgress {
  if (!isRecord(value) || value.version !== 2) return emptyProgress();
  const activity = Array.isArray(value.activity) ? value.activity.flatMap((item) => {
    if (!isRecord(item) || !['viewed', 'completed', 'explored'].includes(String(item.type)) || typeof item.slug !== 'string' || !knownSlugs.has(item.slug)) return [];
    if (typeof item.at !== 'string' || Number.isNaN(Date.parse(item.at))) return [];
    if (item.type === 'completed' && !eligibleSlugs.has(item.slug)) return [];
    if (item.type === 'explored' && !overviewSlugs.has(item.slug)) return [];
    return [{ type: item.type, slug: item.slug, at: item.at } as ProgressActivity];
  }).slice(0, 50) : [];
  return {
    version: 2,
    completed: normalizeRecords(value.completed, eligibleSlugs),
    explored: normalizeRecords(value.explored, overviewSlugs),
    bookmarks: uniqueKnownSlugs(value.bookmarks),
    activity,
  };
}

function migratePreviousProgress(value: unknown): LearningProgress {
  if (!isRecord(value)) return emptyProgress();
  if (value.version === 2) return normalizeProgress(value);
  if (value.version === 1) {
    return normalizeProgress({
      version: 2,
      completed: value.completed,
      explored: [],
      bookmarks: value.bookmarks,
      activity: Array.isArray(value.activity) ? value.activity.filter((item) => isRecord(item) && item.type !== 'explored') : [],
    });
  }
  // Migrate the earliest string-array format without promoting overview topics to lessons.
  return normalizeProgress({
    version: 2,
    completed: uniqueKnownSlugs(value.completed, eligibleSlugs).map((slug) => ({ slug, at: null })),
    explored: [],
    bookmarks: value.bookmarks,
    activity: [],
  });
}

function parseStored(value: string | null): unknown {
  if (value === null) return null;
  try {
    return JSON.parse(value) as unknown;
  } catch {
    return undefined;
  }
}

function readInitialProgress(): LearningProgress {
  let storage: Storage;
  try {
    storage = window.localStorage;
  } catch {
    persistenceAvailable = false;
    return emptyProgress();
  }

  let current: string | null;
  try {
    current = storage.getItem(STORAGE_KEY);
  } catch {
    persistenceAvailable = false;
    return emptyProgress();
  }
  if (current !== null) {
    const parsed = parseStored(current);
    return parsed === undefined ? emptyProgress() : normalizeProgress(parsed);
  }

  for (const key of [PREVIOUS_STORAGE_KEY, LEGACY_STORAGE_KEY]) {
    let previous: string | null;
    try {
      previous = storage.getItem(key);
    } catch {
      persistenceAvailable = false;
      return emptyProgress();
    }
    if (previous === null) continue;
    const parsed = parseStored(previous);
    if (parsed === undefined) continue;
    const migrated = migratePreviousProgress(parsed);
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(migrated));
    } catch {
      persistenceAvailable = false;
    }
    return migrated;
  }
  return emptyProgress();
}

let progress = readInitialProgress();

function notify(): void {
  listeners.forEach((listener) => listener());
}

function update(next: LearningProgress): void {
  progress = normalizeProgress(next);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    persistenceAvailable = true;
  } catch {
    persistenceAvailable = false;
  }
  notify();
}

export function getLearningProgress(): LearningProgress {
  return progress;
}

export function useLearningProgress(): LearningProgress {
  return useSyncExternalStore(subscribeLearningProgress, getLearningProgress, emptyProgress);
}

export function subscribeLearningProgress(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function canPersistLearningProgress(): boolean {
  return persistenceAvailable;
}

export function recordLessonView(slug: string, at = new Date().toISOString()): void {
  if (!knownSlugs.has(slug)) return;
  const event: ProgressActivity = { type: 'viewed', slug, at };
  update({ ...progress, activity: [event, ...progress.activity].slice(0, 50) });
}

export function markLessonCompleted(slug: string, at = new Date().toISOString()): boolean {
  if (!eligibleSlugs.has(slug) || progress.completed.some((item) => item.slug === slug)) return false;
  const event: ProgressActivity = { type: 'completed', slug, at };
  update({
    ...progress,
    completed: [...progress.completed, { slug, at }],
    activity: [event, ...progress.activity].slice(0, 50),
  });
  return true;
}

export function markTopicExplored(slug: string, at = new Date().toISOString()): boolean {
  if (!overviewSlugs.has(slug) || progress.explored.some((item) => item.slug === slug)) return false;
  const event: ProgressActivity = { type: 'explored', slug, at };
  update({
    ...progress,
    explored: [...progress.explored, { slug, at }],
    activity: [event, ...progress.activity].slice(0, 50),
  });
  return true;
}

export function toggleLessonBookmark(slug: string): boolean {
  if (!knownSlugs.has(slug)) return false;
  const isSaved = progress.bookmarks.includes(slug);
  update({ ...progress, bookmarks: isSaved ? progress.bookmarks.filter((item) => item !== slug) : [...progress.bookmarks, slug] });
  return !isSaved;
}

export function clearLearningProgress(): void {
  update(emptyProgress());
}

export function getSavedThreats() {
  return progress.bookmarks.map((slug) => threatBySlug(slug)).filter((item) => item !== undefined);
}
