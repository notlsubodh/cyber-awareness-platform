import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getThreats } from './threats';

const record = {
  slug: 'email-phishing',
  name: 'Email phishing',
  category: 'Phishing & impersonation',
  difficulty: 'Beginner',
  status: 'published',
  minutes: 5,
  summary: 'Learn the warning signs.',
};

describe('getThreats', () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    fetchMock.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => vi.unstubAllGlobals());

  it('requests the API catalog with encoded filters', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify([record]), { status: 200 }));
    await expect(getThreats({ category: record.category, q: 'email scam' })).resolves.toEqual([record]);
    const query = new URLSearchParams({ category: record.category, q: 'email scam' });
    expect(fetchMock).toHaveBeenCalledWith(
      `http://localhost:8000/api/v1/threats?${query.toString()}`,
      expect.objectContaining({ headers: { Accept: 'application/json' } }),
    );
  });

  it('rejects an unsuccessful API response', async () => {
    fetchMock.mockResolvedValue(new Response('', { status: 503 }));
    await expect(getThreats()).rejects.toThrow('HTTP 503');
  });

  it('rejects data that does not match the public catalog schema', async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify([{ ...record, minutes: 'five' }]), { status: 200 }));
    await expect(getThreats()).rejects.toThrow('unexpected format');
  });
});
