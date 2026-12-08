import { describe, expect, it } from 'vitest';
import { threats } from '../../content/threats';
import { learningPaths } from '../../content/learningPaths';
import { summarizeProgress } from './selectors';
import type { LearningProgress } from '../../services/progress';

const empty: LearningProgress = { version: 2, completed: [], explored: [], bookmarks: [], activity: [] };

describe('learning progress summary', () => {
  it('counts every available lesson and overview once in overall progress', () => {
    const summary = summarizeProgress(empty);
    expect(summary.total).toBe(1);
    expect(summary.completed).toBe(0);
    expect(summary.remaining).toBe(1);
    expect(summary.exploredTotal).toBe(29);
    expect(summary.explored).toBe(0);
    expect(summary.unexplored).toBe(29);
    expect(summary.totalItems).toBe(30);
    expect(summary.progressed).toBe(0);
    expect(summary.percentage).toBe(0);
    expect(summary.continueSlug).toBe('email-phishing');
  });

  it('keeps completed lessons and explored overviews distinct and counts each only once', () => {
    const progress: LearningProgress = {
      ...empty,
      completed: [{ slug: 'email-phishing', at: '2026-12-08T00:00:00.000Z' }, { slug: 'email-phishing', at: null }, { slug: 'ransomware', at: null }],
      explored: [{ slug: 'ransomware', at: '2026-12-08T00:00:00.000Z' }, { slug: 'spyware', at: null }],
    };
    const summary = summarizeProgress(progress);
    expect(summary.completed).toBe(1);
    expect(summary.remaining).toBe(0);
    expect(summary.explored).toBe(2);
    expect(summary.unexplored).toBe(27);
    expect(summary.progressed).toBe(3);
    expect(summary.percentage).toBe(10);
    expect(summary.byCategory[0]).toMatchObject({ name: threats[0].category, total: 10, completed: 1, explored: 0, progressed: 1 });
    expect(summary.continueSlug).toBe('spear-phishing');
  });

  it('marks viewed unfinished lessons or topics in progress and continues the latest one', () => {
    const summary = summarizeProgress({
      ...empty,
      activity: [
        { type: 'viewed', slug: 'ransomware', at: '2026-12-08T00:01:00.000Z' },
        { type: 'viewed', slug: 'email-phishing', at: '2026-12-08T00:00:00.000Z' },
      ],
    });
    expect(summary.inProgress).toBe(2);
    expect(summary.continueSlug).toBe('ransomware');
  });

  it('calculates path progress from that path’s unique assigned items', () => {
    const digitalBasics = learningPaths.find((path) => path.slug === 'digital-safety-fundamentals');
    const pathProgress = summarizeProgress({
      ...empty,
      completed: [{ slug: 'email-phishing', at: null }],
      explored: [{ slug: 'account-takeover', at: null }],
    }).byPath.find((path) => path.slug === digitalBasics?.slug);
    expect(pathProgress).toMatchObject({ total: 5, completed: 1, explored: 1, progressed: 2, percentage: 40 });
  });
});
