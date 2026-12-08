import { describe, expect, it } from 'vitest';
import { publishedLessons, threats } from './threats';

describe('curated threat catalog', () => {
  it('contains 30 uniquely addressable topics', () => {
    expect(threats).toHaveLength(30);
    expect(new Set(threats.map((threat) => threat.slug)).size).toBe(30);
  });

  it('provides defensive learning content for each topic', () => {
    for (const threat of threats) {
      expect(threat.intro.length).toBeGreaterThan(20);
      expect(threat.signs.length).toBeGreaterThan(0);
      expect(threat.steps.length).toBeGreaterThan(0);
    }
  });

  it('clearly separates topic overviews from progress-eligible reviewed lessons', () => {
    expect(publishedLessons.map((threat) => threat.slug)).toEqual(['email-phishing']);
    expect(threats.filter((threat) => threat.status === 'overview')).toHaveLength(29);
    expect(threats.filter((threat) => threat.status === 'overview').every((threat) => threat.minutes === undefined)).toBe(true);
  });

  it('links only to existing, unique related topics', () => {
    const slugs = new Set(threats.map((threat) => threat.slug));
    for (const threat of threats) {
      expect(new Set(threat.related).size).toBe(threat.related.length);
      expect(threat.related.every((slug) => slugs.has(slug))).toBe(true);
    }
  });
});
