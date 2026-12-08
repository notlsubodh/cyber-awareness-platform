import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Dashboard from './Dashboard';
import { clearLearningProgress, markLessonCompleted, markTopicExplored, recordLessonView } from '../../services/progress';

function expectOverallCounter(container: HTMLElement, expected: string) {
  expect(container.querySelector('.progress-total > strong')?.textContent?.replace(/\s+/g, ' ')).toBe(expected);
}

describe('learning dashboard', () => {
  beforeEach(() => clearLearningProgress());
  afterEach(cleanup);

  it('welcomes a new learner and explains the all-item progress denominator', () => {
    const { container } = render(<MemoryRouter><Dashboard/></MemoryRouter>);
    expect(screen.getByText('Begin with one useful lesson.')).toBeInTheDocument();
    expectOverallCounter(container, '0 of 30');
    expect(screen.getByRole('progressbar', { name: 'Overall learning progress' })).toHaveAttribute('aria-valuenow', '0');
    expect(screen.getByText(/each published lesson once when completed/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Digital Safety Fundamentals/ })).toHaveAttribute('href', '/threats?path=digital-safety-fundamentals');
  });

  it('synchronizes lesson completion with overall and path progress', () => {
    recordLessonView('email-phishing', '2026-12-08T10:00:00.000Z');
    markLessonCompleted('email-phishing', '2026-12-08T10:05:00.000Z');
    const { container } = render(<MemoryRouter><Dashboard/></MemoryRouter>);
    expectOverallCounter(container, '1 of 30');
    expect(Array.from(container.querySelectorAll('.progress-stats strong'), (item) => item.textContent)).toEqual(['1', '0', '0']);
    expect(screen.getByRole('progressbar', { name: 'Overall learning progress' })).toHaveAttribute('aria-valuenow', '3');
    expect(screen.getByText('Lesson completed')).toBeInTheDocument();
    expect(screen.getByText('First lesson completed')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Digital Safety Fundamentals/ })).toHaveTextContent('1 of 5 items');
  });

  it('keeps explored topics separate from completed lessons and shows them in activity', () => {
    markTopicExplored('ransomware', '2026-12-08T10:05:00.000Z');
    const { container } = render(<MemoryRouter><Dashboard/></MemoryRouter>);
    expectOverallCounter(container, '1 of 30');
    expect(Array.from(container.querySelectorAll('.progress-stats strong'), (item) => item.textContent)).toEqual(['0', '1', '0']);
    expect(screen.getByText('First topic explored')).toBeInTheDocument();
    expect(screen.getByText('Topic explored')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Email phishing/ })).toHaveAttribute('href', '/threats/email-phishing');
  });
});
