import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { StrictMode } from 'react';
import LessonPage from './LessonPage';
import { clearLearningProgress, getLearningProgress } from '../../services/progress';
import i18n from '../../i18n';

function renderLesson(path: string) {
  return render(<MemoryRouter initialEntries={[path]}><Routes><Route path="/threats/:slug" element={<LessonPage/>}/></Routes></MemoryRouter>);
}

describe('lesson completion and saved state', () => {
  beforeEach(async () => {
    clearLearningProgress();
    await i18n.changeLanguage('en');
  });
  afterEach(cleanup);

  it('saves and completes a published lesson as separate actions', async () => {
    renderLesson('/threats/email-phishing');
    const saveButton = screen.getByRole('button', { name: 'Save topic' });
    fireEvent.click(saveButton);
    expect(screen.getByRole('button', { name: 'Saved' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByRole('button', { name: 'Mark lesson as complete' })).toHaveLength(2);
    fireEvent.click(screen.getAllByRole('button', { name: 'Mark lesson as complete' })[0]);
    expect(await screen.findByText('Lesson completed')).toBeInTheDocument();
    expect(getLearningProgress().bookmarks).toEqual(['email-phishing']);
    expect(getLearningProgress().completed.map((item) => item.slug)).toEqual(['email-phishing']);
  });

  it('lets a learner explore an overview without counting it as a completed lesson', async () => {
    renderLesson('/threats/ransomware');
    expect(screen.getByText(/full, reviewed lesson is still in development/)).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'Mark topic as explored' })).toHaveLength(2);
    fireEvent.click(screen.getAllByRole('button', { name: 'Mark topic as explored' })[0]);
    expect(getLearningProgress().completed).toEqual([]);
    expect(getLearningProgress().explored.map((item) => item.slug)).toEqual(['ransomware']);
    expect(await screen.findByText('Topic explored')).toBeInTheDocument();
  });

  it('reveals accessible explanations for the fictional email annotations', () => {
    renderLesson('/threats/email-phishing');
    fireEvent.click(screen.getByRole('button', { name: 'Unexpected sender' }));
    expect(screen.getByRole('button', { name: 'Unexpected sender' })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('status')).toHaveTextContent(/Verify through the shop or delivery service/);
  });

  it('gives feedback for an incorrect answer and then the correct answer', () => {
    renderLesson('/threats/email-phishing');
    fireEvent.click(screen.getByLabelText('Open the email link before the offer expires'));
    expect(screen.getByRole('status')).toHaveTextContent('Try again.');
    fireEvent.click(screen.getByLabelText('Check the delivery through the service’s official app or a contact route you already trust'));
    expect(screen.getByRole('status')).toHaveTextContent('That is the safer choice.');
  });

  it('records only one view during React Strict Mode effect replay', () => {
    render(<StrictMode><MemoryRouter initialEntries={['/threats/email-phishing']}><Routes><Route path="/threats/:slug" element={<LessonPage/>}/></Routes></MemoryRouter></StrictMode>);
    expect(getLearningProgress().activity.filter((event) => event.type === 'viewed')).toHaveLength(1);
  });

  it('translates the progress action and explains when lesson content is English-only', async () => {
    renderLesson('/threats/email-phishing');
    await i18n.changeLanguage('ne');
    expect(await screen.findByText(i18n.t('englishContentNotice'))).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: i18n.t('markLessonComplete') })).toHaveLength(2);
  });
});
