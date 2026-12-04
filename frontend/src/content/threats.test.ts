import { describe, expect, it } from 'vitest';
import { threats } from './threats';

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
});
