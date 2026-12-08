import { ArrowRight, Bookmark, BookOpen, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLearningProgress, toggleLessonBookmark } from '../../services/progress';
import { threatBySlug } from '../../content/threats';
import Footer from '../../components/layout/Footer';

export default function Saved() {
  const progress = useLearningProgress();
  const [message, setMessage] = useState('');
  const saved = progress.bookmarks.map((slug) => threatBySlug(slug)).filter((item) => item !== undefined);

  return <main className="page-shell learning-page saved-page">
    <div className="breadcrumb"><Link to="/">Home</Link><span>/</span><span>Saved</span></div>
    <header className="learning-page-head">
      <span className="section-kicker">Your personal reading list</span>
      <h1>Saved <em>for later.</em></h1>
      <p>These topics are saved in this browser. Saving a topic does not mark it complete.</p>
    </header>
    {message && <p className="storage-notice" role="status">{message}</p>}
    {saved.length ? <div className="saved-list">{saved.map((item) => <article className="saved-item" key={item.slug}>
      <span className="saved-item-icon"><BookOpen size={20}/></span>
      <div className="saved-item-copy"><span className="card-category">{item.category}</span><h2><Link to={`/threats/${item.slug}`}>{item.name}</Link></h2><p>{item.summary}</p><span className={`content-status ${item.status}`}>{item.status === 'published' ? 'Reviewed lesson' : 'Topic overview'}</span></div>
      <Link className="saved-open" to={`/threats/${item.slug}`} aria-label={`Open ${item.name}`}>Open <ArrowRight size={16}/></Link>
      <button className="remove-saved" aria-label={`Remove ${item.name} from saved`} onClick={() => { toggleLessonBookmark(item.slug); setMessage(`${item.name} removed from saved.`); }}><Trash2 size={17}/></button>
    </article>)}</div> : <section className="saved-empty"><span><Bookmark size={25}/></span><h2>No saved topics yet</h2><p>Save a topic from its page and it will be ready to revisit here.</p><Link className="button primary" to="/threats">Explore threats <ArrowRight size={16}/></Link></section>}
    <footer className="learning-page-footer"><span>{saved.length} saved {saved.length === 1 ? 'topic' : 'topics'}</span><Link to="/dashboard">View my learning <ArrowRight size={15}/></Link></footer>
    <Footer/>
  </main>;
}
