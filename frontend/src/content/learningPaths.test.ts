import { describe, expect, it } from 'vitest';
import { learningPaths } from './learningPaths';
import { threats } from './threats';

describe('learning paths', () => {
  it('covers all requested learning areas with valid, non-duplicated topics', () => {
    expect(learningPaths.map((path) => path.name)).toEqual([
      'Digital Safety Fundamentals',
      'Recognizing Online Scams',
      'Email and Messaging Safety',
      'Social Media Safety',
      'Account and Password Protection',
      'Mobile Device Safety',
      'Financial and Shopping Safety',
      'Incident Response Fundamentals',
    ]);
    const catalogSlugs = new Set(threats.map((threat) => threat.slug));
    for (const path of learningPaths) {
      expect(path.topicSlugs.length).toBeGreaterThan(0);
      expect(new Set(path.topicSlugs).size).toBe(path.topicSlugs.length);
      expect(path.topicSlugs.every((slug) => catalogSlugs.has(slug))).toBe(true);
    }
    expect(new Set(learningPaths.flatMap((path) => path.topicSlugs))).toEqual(catalogSlugs);
  });
});
