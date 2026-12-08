import { beforeEach, describe, expect, it, vi } from 'vitest';

const STORAGE_KEY = 'cyberlens-progress-v2';

describe('guest learning progress', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.resetModules();
  });

  it('marks a published lesson once and keeps saving separate from completion', async () => {
    const progress = await import('./progress');
    expect(progress.markLessonCompleted('email-phishing', '2026-12-08T10:00:00.000Z')).toBe(true);
    expect(progress.markLessonCompleted('email-phishing', '2026-12-08T10:01:00.000Z')).toBe(false);
    expect(progress.toggleLessonBookmark('email-phishing')).toBe(true);
    expect(progress.toggleLessonBookmark('email-phishing')).toBe(false);
    expect(progress.getLearningProgress().completed).toHaveLength(1);
    expect(progress.getLearningProgress().explored).toEqual([]);
    expect(progress.getLearningProgress().bookmarks).toEqual([]);
    expect(progress.getLearningProgress().activity.filter((item) => item.type === 'completed')).toHaveLength(1);
  });

  it('records topic exploration separately, once, and never as lesson completion', async () => {
    const progress = await import('./progress');
    expect(progress.markTopicExplored('ransomware', '2026-12-08T10:00:00.000Z')).toBe(true);
    expect(progress.markTopicExplored('ransomware', '2026-12-08T10:01:00.000Z')).toBe(false);
    expect(progress.markTopicExplored('email-phishing')).toBe(false);
    expect(progress.markLessonCompleted('ransomware')).toBe(false);
    expect(progress.getLearningProgress().explored.map((item) => item.slug)).toEqual(['ransomware']);
    expect(progress.getLearningProgress().completed).toEqual([]);
  });

  it('restores completed, explored, viewed, and saved state from persistent storage', async () => {
    const progress = await import('./progress');
    progress.recordLessonView('email-phishing', '2026-12-08T10:00:00.000Z');
    progress.markLessonCompleted('email-phishing', '2026-12-08T10:05:00.000Z');
    progress.markTopicExplored('ransomware', '2026-12-08T10:10:00.000Z');
    progress.toggleLessonBookmark('email-phishing');
    vi.resetModules();
    const reloaded = await import('./progress');
    expect(reloaded.getLearningProgress().completed.map((item) => item.slug)).toEqual(['email-phishing']);
    expect(reloaded.getLearningProgress().explored.map((item) => item.slug)).toEqual(['ransomware']);
    expect(reloaded.getLearningProgress().bookmarks).toEqual(['email-phishing']);
    expect(reloaded.getLearningProgress().activity.map((item) => item.type)).toEqual(['explored', 'completed', 'viewed']);
  });

  it('migrates version 1 progress and keeps completion, bookmarks, and valid activity', async () => {
    localStorage.setItem('cyberlens-progress-v1', JSON.stringify({
      version: 1,
      completed: [{ slug: 'email-phishing', at: '2026-12-08T10:00:00.000Z' }, { slug: 'ransomware', at: null }],
      bookmarks: ['ransomware', 'unknown-topic'],
      activity: [{ type: 'viewed', slug: 'ransomware', at: '2026-12-08T10:01:00.000Z' }],
    }));
    const progress = await import('./progress');
    expect(progress.getLearningProgress().completed.map((item) => item.slug)).toEqual(['email-phishing']);
    expect(progress.getLearningProgress().explored).toEqual([]);
    expect(progress.getLearningProgress().bookmarks).toEqual(['ransomware']);
    expect(progress.getLearningProgress().activity).toHaveLength(1);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}').version).toBe(2);
  });

  it('migrates the earliest local format without promoting overviews to completed lessons', async () => {
    localStorage.setItem('cyberlens-progress', JSON.stringify({
      completed: ['email-phishing', 'ransomware'],
      bookmarks: ['ransomware', 'unknown-topic'],
    }));
    const progress = await import('./progress');
    expect(progress.getLearningProgress().completed.map((item) => item.slug)).toEqual(['email-phishing']);
    expect(progress.getLearningProgress().bookmarks).toEqual(['ransomware']);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}').version).toBe(2);
  });

  it('recovers safely from malformed current storage while keeping usable storage available', async () => {
    localStorage.setItem(STORAGE_KEY, '{invalid');
    const progress = await import('./progress');
    expect(progress.getLearningProgress()).toEqual({ version: 2, completed: [], explored: [], bookmarks: [], activity: [] });
    expect(progress.canPersistLearningProgress()).toBe(true);
    progress.toggleLessonBookmark('email-phishing');
    expect(progress.canPersistLearningProgress()).toBe(true);
  });
});
