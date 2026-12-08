import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Saved from './Saved';
import { clearLearningProgress, getLearningProgress, markLessonCompleted, markTopicExplored, toggleLessonBookmark } from '../../services/progress';

describe('saved topics', () => {
  beforeEach(() => clearLearningProgress());
  afterEach(cleanup);

  it('shows a useful empty state', () => {
    render(<MemoryRouter><Saved/></MemoryRouter>);
    expect(screen.getByText('No saved topics yet')).toBeInTheDocument();
  });

  it('lists saved content separately from completion and supports removal', () => {
    toggleLessonBookmark('email-phishing');
    markLessonCompleted('email-phishing');
    render(<MemoryRouter><Saved/></MemoryRouter>);
    expect(screen.getByRole('heading', { name: 'Email phishing' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Open Email phishing' })).toHaveAttribute('href', '/threats/email-phishing');
    fireEvent.click(screen.getByRole('button', { name: 'Remove Email phishing from saved' }));
    expect(screen.getByText('No saved topics yet')).toBeInTheDocument();
    expect(getLearningProgress().completed.map((item) => item.slug)).toEqual(['email-phishing']);
    expect(getLearningProgress().bookmarks).toEqual([]);
  });

  it('removing a saved overview does not remove its explored progress', () => {
    toggleLessonBookmark('ransomware');
    markTopicExplored('ransomware');
    render(<MemoryRouter><Saved/></MemoryRouter>);
    fireEvent.click(screen.getByRole('button', { name: 'Remove Ransomware from saved' }));
    expect(getLearningProgress().bookmarks).toEqual([]);
    expect(getLearningProgress().explored.map((item) => item.slug)).toEqual(['ransomware']);
    expect(getLearningProgress().completed).toEqual([]);
  });
});
