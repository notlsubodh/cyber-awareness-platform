import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { getThreats } from '../services/threats';

vi.mock('../services/threats', () => ({ getThreats: vi.fn() }));

const getThreatsMock = vi.mocked(getThreats);
const sampleThreat = {
  slug: 'email-phishing',
  name: 'Email phishing',
  category: 'Phishing & impersonation',
  difficulty: 'Beginner' as const,
  minutes: 5,
  summary: 'Learn the warning signs.',
};

function renderExplorer() {
  return render(<MemoryRouter initialEntries={['/threats']}><App /></MemoryRouter>);
}

describe('threat explorer API integration', () => {
  afterEach(cleanup);

  beforeEach(() => {
    getThreatsMock.mockReset();
    getThreatsMock.mockResolvedValue([sampleThreat]);
  });

  it('shows topics returned by the API', async () => {
    renderExplorer();
    expect(await screen.findByRole('link', { name: /Email phishing/ })).toBeInTheDocument();
    expect(getThreatsMock).toHaveBeenCalledWith({ category: undefined, q: undefined }, expect.any(AbortSignal));
  });

  it('sends search text to the API', async () => {
    renderExplorer();
    await screen.findByRole('link', { name: /Email phishing/ });
    fireEvent.change(screen.getByRole('textbox', { name: 'Search threats' }), { target: { value: 'ransomware' } });
    await waitFor(() => expect(getThreatsMock).toHaveBeenLastCalledWith(
      { category: undefined, q: 'ransomware' }, expect.any(AbortSignal),
    ));
  });

  it('shows an error and lets the learner retry', async () => {
    getThreatsMock.mockRejectedValueOnce(new Error('Network unavailable'));
    getThreatsMock.mockResolvedValueOnce([sampleThreat]);
    renderExplorer();
    expect(await screen.findByRole('alert')).toHaveTextContent('Network unavailable');
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByRole('link', { name: /Email phishing/ })).toBeInTheDocument();
  });
});
