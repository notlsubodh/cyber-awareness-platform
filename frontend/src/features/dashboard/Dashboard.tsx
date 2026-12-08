import { ArrowRight, BookOpen, Bookmark, Check, Clock3, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import { publishedLessons, threatBySlug } from '../../content/threats';
import { useLearningProgress, canPersistLearningProgress } from '../../services/progress';
import { summarizeProgress } from '../progress/selectors';
import Footer from '../../components/layout/Footer';

function formatDate(value: string): string {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(new Date(value));
}

export default function Dashboard() {
  const progress = useLearningProgress();
  const summary = summarizeProgress(progress);
  const continueItem = summary.continueSlug ? threatBySlug(summary.continueSlug) : undefined;
  const hasProgress = summary.progressed > 0 || progress.activity.length > 0;
  const totalItems = summary.totalItems;

  return <main className="page-shell learning-page">
    <div className="breadcrumb"><Link to="/">Home</Link><span>/</span><span>My learning</span></div>
    <header className="learning-page-head">
      <span className="section-kicker">Your learning space</span>
      <h1>My <em>learning.</em></h1>
      <p>A private overview saved on this device. No account is needed.</p>
    </header>
    {!canPersistLearningProgress() && <p className="storage-notice" role="status">This browser did not allow local storage. Progress is available only while this page stays open.</p>}

    {!hasProgress && <section className="welcome-panel">
      <span className="welcome-icon"><BookOpen size={23}/></span>
      <div><span className="section-kicker">A fresh start</span><h2>Begin with one useful lesson.</h2><p>Start with the reviewed Email phishing lesson. You can also explore any of the topic overviews.</p></div>
      <Link className="button primary" to={`/threats/${publishedLessons[0]?.slug ?? 'email-phishing'}`}>Start learning <ArrowRight size={16}/></Link>
    </section>}

    <section className="progress-overview" aria-labelledby="progress-title">
      <div className="progress-overview-head"><div><span className="section-kicker">Your learning journey</span><h2 id="progress-title">Overall progress</h2></div><Link to="/threats">Browse all {totalItems} topics <ArrowRight size={15}/></Link></div>
      <div className="progress-total">
        <strong>{summary.progressed} <span>of</span> {summary.totalItems}</strong>
        <span>available learning items completed or explored</span>
        <div className="progress-track" role="progressbar" aria-label="Overall learning progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={summary.percentage}><span style={{ width: `${summary.percentage}%` }}/></div>
        <small>{summary.percentage}% · {summary.totalItems - summary.progressed} learning items remaining</small>
        <p className="progress-definition">Overall progress counts each published lesson once when completed, and each topic overview once when explored. Saved topics do not affect this total.</p>
      </div>
      <div className="progress-stats">
        <div><strong>{summary.completed}</strong><span>Full lessons completed</span><small>{summary.remaining} remaining</small></div>
        <div><strong>{summary.explored}</strong><span>Topics explored</span><small>{summary.unexplored} unexplored</small></div>
        <div><strong>{summary.inProgress}</strong><span>Items in progress</span><small>Opened, not recorded yet</small></div>
      </div>
    </section>

    <div className="dashboard-columns">
      <section className="dashboard-panel" aria-labelledby="continue-title">
        <span className="section-kicker">Pick up where you left off</span><h2 id="continue-title">Continue learning</h2>
        {continueItem ? <Link to={`/threats/${continueItem.slug}`} className="continue-card"><span className="continue-icon"><BookOpen size={20}/></span><div><strong>{continueItem.name}</strong><small>{progress.activity.find((event) => event.type === 'viewed' && event.slug === continueItem.slug) ? 'Continue your most recently opened unfinished item' : continueItem.status === 'published' ? 'Your next reviewed lesson' : 'Your next topic overview'}</small></div><ArrowRight size={18}/></Link>
          : <div className="dashboard-empty"><Check size={19}/><p>You have recorded progress on every available learning item.</p><Link to="/threats">Review the library <ArrowRight size={15}/></Link></div>}
        <div className="category-progress"><h3>Progress by category</h3>{summary.byCategory.map((item) => <div className="category-progress-row" key={item.name}><div><span>{item.name}</span><small>{item.progressed} of {item.total} · {item.completed} lessons, {item.explored} topics</small></div><div className="progress-track" role="progressbar" aria-label={`${item.name} progress`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={item.percentage}><span style={{ width: `${item.percentage}%` }}/></div></div>)}</div>
      </section>

      <section className="dashboard-panel" id="paths" aria-labelledby="paths-title">
        <span className="section-kicker">Choose a guided collection</span><h2 id="paths-title">Learning paths</h2>
        <div className="path-progress-list">{summary.byPath.map((path) => <Link to={`/threats?path=${path.slug}`} className="path-progress-row" key={path.slug}>
          <span className="path-progress-copy"><strong>{path.name}</strong><small>{path.progressed} of {path.total} items · {path.completed} lessons, {path.explored} topics</small></span>
          <span className="path-progress-value">{path.percentage}%</span>
          <span className="progress-track" role="progressbar" aria-label={`${path.name} progress`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={path.percentage}><span style={{ width: `${path.percentage}%` }}/></span>
        </Link>)}</div>
      </section>

      <section className="dashboard-panel" aria-labelledby="activity-title">
        <span className="section-kicker">Your activity on this device</span><h2 id="activity-title">Recent activity</h2>
        {summary.recentActivity.length ? <ol className="activity-list">{summary.recentActivity.map(({ event, title }, index) => <li key={`${event.type}-${event.slug}-${event.at}-${index}`}><span className="activity-icon">{event.type === 'completed' ? <Check size={15}/> : event.type === 'explored' ? <Compass size={15}/> : <Clock3 size={15}/>}</span><div><strong>{event.type === 'completed' ? 'Lesson completed' : event.type === 'explored' ? 'Topic explored' : 'Item opened'}</strong><Link to={`/threats/${event.slug}`}>{title}</Link><small>{formatDate(event.at)}</small></div></li>)}</ol>
          : <div className="dashboard-empty"><Clock3 size={19}/><p>Your completed lessons, explored topics, and recently opened content will appear here.</p></div>}
        <Link to="/saved" className="saved-shortcut"><Bookmark size={17}/><span><strong>Saved topics</strong><small>{progress.bookmarks.length} saved on this device</small></span><ArrowRight size={16}/></Link>
      </section>
    </div>

    {summary.completed > 0 && <section className="milestone-panel"><span><Check size={18}/></span><div><strong>First lesson completed</strong><small>A milestone based on a recorded published lesson.</small></div></section>}
    {summary.explored > 0 && <section className="milestone-panel explored-milestone"><span><Compass size={18}/></span><div><strong>First topic explored</strong><small>A topic overview you recorded as explored.</small></div></section>}
    <footer className="learning-page-footer"><span>Progress is stored only in this browser and is not synced to an account.</span><Link to="/saved">Open saved topics <ArrowRight size={15}/></Link></footer>
    <Footer/>
  </main>;
}
