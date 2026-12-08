export interface ThreatSummary {
  slug: string;
  name: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate';
  status: 'published' | 'overview';
  minutes: number | null;
  summary: string;
}

interface ThreatQuery {
  category?: string;
  q?: string;
}

function isThreatSummary(value: unknown): value is ThreatSummary {
  if (typeof value !== 'object' || value === null) return false;
  const item = value as Record<string, unknown>;
  return typeof item.slug === 'string'
    && typeof item.name === 'string'
    && typeof item.category === 'string'
    && (item.difficulty === 'Beginner' || item.difficulty === 'Intermediate')
    && (item.status === 'published' || item.status === 'overview')
    && (item.minutes === null || typeof item.minutes === 'number')
    && typeof item.summary === 'string';
}

function apiBaseUrl(): string {
  return (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1').replace(/\/+$/, '');
}

export async function getThreats(query: ThreatQuery = {}, signal?: AbortSignal): Promise<ThreatSummary[]> {
  const params = new URLSearchParams();
  if (query.category) params.set('category', query.category);
  if (query.q) params.set('q', query.q);
  const suffix = params.size ? `?${params.toString()}` : '';
  const response = await fetch(`${apiBaseUrl()}/threats${suffix}`, {
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(`The threat library request failed (HTTP ${response.status}).`);
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new Error('The threat library returned an unreadable response.');
  }

  if (!Array.isArray(payload) || !payload.every(isThreatSummary)) {
    throw new Error('The threat library returned data in an unexpected format.');
  }
  return payload;
}
