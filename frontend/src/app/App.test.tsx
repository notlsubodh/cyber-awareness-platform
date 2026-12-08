import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { getThreats } from '../services/threats';
import i18n from '../i18n';
import { clearLearningProgress, markLessonCompleted } from '../services/progress';

vi.mock('../services/threats', () => ({ getThreats: vi.fn() }));

const getThreatsMock = vi.mocked(getThreats);
const sampleThreat = {
  slug: 'email-phishing',
  name: 'Email phishing',
  category: 'Phishing & impersonation',
  difficulty: 'Beginner' as const,
  status: 'published' as const,
  minutes: 5,
  summary: 'Learn the warning signs.',
};

function renderExplorer(path = '/threats') {
  return render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
}

describe('threat explorer API integration', () => {
  afterEach(cleanup);

  beforeEach(async () => {
    getThreatsMock.mockReset();
    getThreatsMock.mockResolvedValue([sampleThreat]);
    clearLearningProgress();
    localStorage.removeItem('cyberlens-language');
    localStorage.removeItem('cyberlens-theme');
    document.documentElement.dataset.theme = 'dark';
    await i18n.changeLanguage('en');
  });

  it('shows topics returned by the API', async () => {
    renderExplorer();
    expect(await screen.findByRole('link', { name: /Email phishing/ })).toBeInTheDocument();
    expect(getThreatsMock).toHaveBeenCalledWith({ category: undefined, q: undefined }, expect.any(AbortSignal));
  });

  it('filters API results to the selected learning path', async () => {
    renderExplorer('/threats?path=digital-safety-fundamentals');
    expect(await screen.findByRole('link', { name: /Email phishing/ })).toBeInTheDocument();
    expect(screen.getByText('Digital Safety Fundamentals')).toBeInTheDocument();
    expect(screen.getByText('1 topics')).toBeInTheDocument();
  });

  it('shows the saved completion state beside the topic in the explorer', async () => {
    markLessonCompleted('email-phishing', '2026-12-08T10:00:00.000Z');
    renderExplorer();
    expect(await screen.findByRole('link', { name: /Email phishing/ })).toBeInTheDocument();
    expect(screen.getByText('Lesson completed')).toBeInTheDocument();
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

  it('switches the translated navigation labels without changing the current page', async () => {
    renderExplorer();
    await screen.findByRole('link', { name: /Email phishing/ });
    fireEvent.change(screen.getByRole('combobox', { name: 'Navigation language' }), { target: { value: 'ne' } });
    expect(await screen.findByRole('link', { name: i18n.t('explore') })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: i18n.t('learn') })).toBeInTheDocument();
  });

  it('changes the theme and keeps the selected theme when toggled back', async () => {
    renderExplorer();
    await screen.findByRole('link', { name: /Email phishing/ });
    fireEvent.click(screen.getByRole('button', { name: 'Toggle light and dark theme' }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
    fireEvent.click(screen.getByRole('button', { name: 'Toggle light and dark theme' }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  });
});
