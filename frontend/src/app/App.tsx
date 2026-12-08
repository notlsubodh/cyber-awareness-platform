import { useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { ArrowDown, ArrowRight, BookOpen, ChevronDown, CircleHelp, Compass, Languages, Menu, Moon, Search, ShieldCheck, Sun, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { threats } from '../content/threats';
import { learningPaths } from '../content/learningPaths';
import { getThreats, type ThreatSummary } from '../services/threats';
import { useLearningProgress, type LearningProgress } from '../services/progress';
import { summarizeProgress } from '../features/progress/selectors';
import Dashboard from '../features/dashboard/Dashboard';
import Saved from '../features/bookmarks/Saved';
import LessonPage from '../features/learning/LessonPage';
import LearningPathPreview from '../features/paths/LearningPathPreview';
import Footer from '../components/layout/Footer';

function readTheme(): 'dark' | 'light' {
  try {
    return window.localStorage.getItem('cyberlens-theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function Header(){const {t,i18n}=useTranslation();const [theme,setTheme]=useState(readTheme);const [open,setOpen]=useState(false);useEffect(()=>{document.documentElement.dataset.theme=theme;try{window.localStorage.setItem('cyberlens-theme',theme)}catch{/* Theme still works for this page session. */}},[theme]);return <header className="topbar"><Link to="/" className="brand"><span className="brand-mark"><ShieldCheck size={21}/></span>cyberlens<span className="brand-dot">.</span></Link><button className="mobile-menu" aria-label="Toggle menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><nav className={open?'nav open':'nav'}><Link to="/threats" onClick={()=>setOpen(false)}>{t('explore')}</Link><a href="/#approach" onClick={()=>setOpen(false)}>{t('learn')}</a><a href="/#paths" onClick={()=>setOpen(false)}>Learning paths</a><Link to="/dashboard" onClick={()=>setOpen(false)}>My learning</Link><Link to="/saved" onClick={()=>setOpen(false)}>Saved</Link><Link to="/help" onClick={()=>setOpen(false)}>Get help</Link></nav><div className="toolbar"><label className="language"><Languages size={15}/><select aria-label="Navigation language" value={i18n.language} onChange={e=>{void i18n.changeLanguage(e.target.value);try{window.localStorage.setItem('cyberlens-language',e.target.value)}catch{/* The selected language still applies until the page closes. */}}}><option value="en">EN</option><option value="ne">ने</option><option value="hi">हि</option></select></label><button className="icon-button" aria-label="Toggle light and dark theme" onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?<Sun size={18}/>:<Moon size={18}/>}</button></div></header>}
function Home(){const progress=useLearningProgress();return <><section className="hero"><div className="hero-copy"><span className="eyebrow"><span className="eyebrow-dot"/>A clearer view of online safety</span><h1>See the signs.<br/><em>Stay safer.</em></h1><p>Understand how online deception works, recognize the warning signs, and know what to do next. No technical background needed.</p><div className="hero-actions"><Link className="button primary" to="/threats">Explore threats <ArrowRight size={17}/></Link><a className="text-link" href="#approach">How we teach <ArrowDown size={15}/></a></div><div className="hero-note"><ShieldCheck size={18}/><span>Practical, supportive learning<br/><small>Explore freely. No account required.</small></span></div></div><div className="hero-art" aria-label="Illustration of looking closely at a suspicious message"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="lens"><div className="lens-inner"><span className="mail-line long"/><span className="mail-line"/><span className="mail-line short"/><span className="alert-mark">!</span></div></div><div className="art-caption"><span className="caption-dot"/>Pause. Look closer.</div><div className="art-stamp">CL<br/><span>01 / 30</span></div></div></section><div className="ticker"><span>Recognize</span><i>✳</i><span>Question</span><i>✳</i><span>Verify</span><i>✳</i><span>Respond</span><i>✳</i><span>Recognize</span></div><section className="section intro-section" id="approach"><div className="section-kicker">01 — A different kind of guide</div><div className="intro-grid"><h2>Security starts<br/>with <em>understanding.</em></h2><div><p>Scams are designed to feel convincing. CyberLens helps you see the human story behind digital threats without blame or jargon.</p><p>Learn at your own pace with fictional examples, short lessons, and clear next steps that put you back in control.</p><Link to="/threats" className="inline-link">Start exploring <ArrowRight size={16}/></Link></div></div></section><section className="section threat-section" id="threats"><div className="section-head"><div><div className="section-kicker">02 — The threat library</div><h2>What would you like<br/>to understand?</h2></div><Link className="text-link" to="/threats">View all 30 topics <ArrowRight size={16}/></Link></div><div className="feature-grid">{threats.slice(0,3).map((t,i)=><ThreatCard key={t.slug} threat={t} number={`0${i+1}`} learningState={getLearningState(progress,t.slug)}/>)}</div></section><section className="path-section" id="paths"><div className="path-inner"><div><div className="section-kicker">03 — Choose a learning path</div><h2>Small steps.<br/><em>Useful habits.</em></h2><p>Start with what matters to you. Each short path brings together practical topics you can use in everyday life.</p></div><LearningPathPreview /></div></section><section className="section approach-section"><div className="section-kicker">04 — How CyberLens works</div><div className="approach-grid">{[['01','Notice the moment','See a situation from the perspective of the person receiving the message.'],['02','Understand the pressure','Learn why urgency, trust, and distraction can affect anyone.'],['03','Choose your next step','Practice calm verification and find supportive recovery guidance.']].map(([n,title,copy])=><article className="approach-item" key={n}><span>{n}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section><section className="callout"><div className="callout-icon"><CircleHelp size={28}/></div><div><span className="section-kicker">Not sure what happened?</span><h2>You deserve support,<br/>not blame.</h2><p>If something feels wrong, pause and talk to someone you trust. Our recovery guide helps you find a sensible first step.</p></div><Link className="button outline" to="/help">Visit the help guide <ArrowRight size={16}/></Link></section><LearningPreview/><Footer/></>}
type ThreatCardData = Pick<ThreatSummary, 'slug' | 'name' | 'category' | 'difficulty' | 'summary' | 'status'> & { minutes?: number | null };
type LearningStateLabel = 'Lesson completed' | 'Topic explored';

function getLearningState(progress: LearningProgress, slug: string): LearningStateLabel | undefined {
  if (progress.completed.some((item) => item.slug === slug)) return 'Lesson completed';
  if (progress.explored.some((item) => item.slug === slug)) return 'Topic explored';
  return undefined;
}

function ThreatCard({ threat, number, learningState }: { threat: ThreatCardData; number: string; learningState?: LearningStateLabel }) {
  return <Link to={`/threats/${threat.slug}`} className="threat-card">
    <div className="card-top"><span>{number}</span>{learningState && <span className="card-learning-state">{learningState}</span>}<span className="card-arrow"><ArrowRight size={18}/></span></div>
    <div className="card-symbol"><ShieldCheck size={22}/></div>
    <span className="card-category">{threat.category}</span><h3>{threat.name}</h3><p>{threat.summary}</p>
    <div className="card-bottom"><span>{threat.minutes ? <><BookOpen size={14}/>{threat.minutes} min</> : 'Topic overview'}</span><span>{threat.difficulty}</span></div>
  </Link>;
}
function LearningPreview() {
  const progress = useLearningProgress();
  const summary = summarizeProgress(progress);
  const next = summary.continueSlug ? threats.find((item) => item.slug === summary.continueSlug) : undefined;
  return <section className="learning-preview section"><div>
    <span className="section-kicker">Your learning</span>
    <h2>{progress.activity.length ? 'Keep your momentum.' : 'A learning space that remembers.'}</h2>
    <p>{progress.activity.length
      ? `${summary.progressed} of ${summary.totalItems} learning items recorded: ${summary.completed} full lessons and ${summary.explored} explored topics. Your progress stays on this device.`
      : 'Explore freely. Your saved topics, completed lessons, and explored topics will appear in one place on this device.'}</p>
    {next && <Link className="inline-link" to={`/threats/${next.slug}`}>Continue with {next.name} <ArrowRight size={16}/></Link>}
  </div><div className="learning-preview-actions"><Link className="button primary" to="/dashboard">Open my learning <ArrowRight size={16}/></Link><Link className="text-link" to="/saved">Saved topics <ArrowRight size={15}/></Link></div></section>;
}
function Explorer() {
  const navigate = useNavigate();
  const routeLocation = useLocation();
  const query = new URLSearchParams(routeLocation.search);
  const requestedCategory = query.get('category');
  const selectedPath = learningPaths.find((path) => path.slug === query.get('path'));
  const categories = ['All topics', ...new Set(threats.map((threat) => threat.category))];
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(categories.find((item) => item.toLowerCase().includes((requestedCategory || '').toLowerCase())) || 'All topics');
  const [items, setItems] = useState<ThreatSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const progress = useLearningProgress();

  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      setLoading(true);
      setError('');
      getThreats({ category: category === 'All topics' ? undefined : category, q: search.trim() || undefined }, controller.signal)
        .then((results) => setItems(selectedPath ? results.filter((item) => selectedPath.topicSlugs.includes(item.slug)) : results))
        .catch((reason: unknown) => {
          if (!controller.signal.aborted) {
            setItems([]);
            setError(reason instanceof Error ? reason.message : 'The threat library could not be loaded. Please try again.');
          }
        })
        .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    }, 180);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [category, search, retry, selectedPath]);

  return <main className="page-shell">
    <div className="breadcrumb"><Link to="/">Home</Link><span>/</span><span>Explore threats</span></div>
    <div className="explorer-intro"><span className="section-kicker">A field guide to online risks</span><h1>Explore <em>threats.</em></h1><p>A curated learning library?not a ranking. Start with a topic or search for something you have encountered.</p></div>
    {selectedPath && <div className="path-filter-notice"><span>Learning path</span><strong>{selectedPath.name}</strong><p>{selectedPath.description}</p><Link to="/dashboard">See path progress <ArrowRight size={15}/></Link></div>}
    <div className="search-box"><Search size={19}/><input aria-label="Search threats" maxLength={100} placeholder="Try ?unexpected text? or ?account security?" value={search} onChange={(event) => setSearch(event.target.value)}/>{search && <button aria-label="Clear search" onClick={() => setSearch('')}><X size={17}/></button>}</div>
    <div className="filter-row"><span>{loading ? 'Loading topics?' : `${items.length} topics`}</span><label>Filter by area <ChevronDown size={15}/><select aria-label="Filter by area" value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label></div>
    {loading && items.length === 0 ? <div className="empty" role="status"><Compass size={28}/><h2>Loading the threat library</h2><p>Fetching the latest topic list from CyberLens.</p></div>
      : error ? <div className="empty" role="alert"><CircleHelp size={28}/><h2>Could not load topics</h2><p>{error}</p><button className="button primary" onClick={() => setRetry((value) => value + 1)}>Try again</button></div>
      : items.length ? <div className="threat-list">{items.map((item, index) => <ThreatCard key={item.slug} threat={item} number={String(index + 1).padStart(2, '0')} learningState={getLearningState(progress, item.slug)}/>)}</div>
      : <div className="empty"><Compass size={28}/><h2>No topics found</h2><p>Try another word or choose a different area.</p><button className="text-link" onClick={() => { setSearch(''); setCategory('All topics'); navigate('/threats'); }}>Clear filters</button></div>}
    {loading && items.length > 0 && <p className="loading-more" role="status">Updating results?</p>}
    <Footer/>
  </main>;
}
function Help(){return <main className="page-shell help-page"><div className="breadcrumb"><Link to="/">Home</Link><span>/</span><span>Get help</span></div><div className="explorer-intro"><span className="section-kicker">A steady first step</span><h1>If something <em>happened.</em></h1><p>You do not have to figure everything out at once. Start with what feels safe and ask for support.</p></div><div className="help-steps">{[['01','Pause contact','Do not reply, pay, or share more information while you are unsure. Save the message if it is safe to do so.'],['02','Tell someone you trust','A trusted adult, family member, school staff member, or another supportive person can help you think clearly.'],['03','Secure affected accounts','Use a trusted device and go directly to the official app or website. Change reused passwords and turn on extra sign-in protection.'],['04','Report and get local help','Report the message to the service involved. If money, threats, or personal safety are involved, ask a trusted adult to help find the appropriate local support.']].map(([n,title,copy])=><article key={n}><span>{n}</span><div><h2>{title}</h2><p>{copy}</p></div></article>)}</div><p className="help-footnote">This guide is general education and cannot replace local emergency, legal, or financial advice.</p><Footer/></main>}
function NotFound(){return <main className="page-shell"><div className="empty"><span className="section-kicker">404 — Lost your place?</span><h1>Let's find a <em>clearer path.</em></h1><p>That page could not be found.</p><Link to="/" className="button primary">Go home <ArrowRight size={16}/></Link></div><Footer/></main>}
export default function App(){return <><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/threats" element={<Explorer/>}/><Route path="/threats/:slug" element={<LessonPage/>}/><Route path="/dashboard" element={<Dashboard/>}/><Route path="/saved" element={<Saved/>}/><Route path="/help" element={<Help/>}/><Route path="*" element={<NotFound/>}/></Routes></>}
