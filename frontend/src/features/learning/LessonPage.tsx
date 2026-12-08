import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Bookmark, Check, ShieldCheck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { threatBySlug } from '../../content/threats';
import { markLessonCompleted, markTopicExplored, recordLessonView, toggleLessonBookmark, useLearningProgress } from '../../services/progress';
import Footer from '../../components/layout/Footer';

export default function LessonPage() {
  const { slug = '' } = useParams();
  const { t, i18n } = useTranslation();
  const threat = threatBySlug(slug);
  const progress = useLearningProgress();
  const [selectedAnnotation, setSelectedAnnotation] = useState<number | null>(null);
  const [answer, setAnswer] = useState<number | null>(null);
  const [message, setMessage] = useState('');
  const recordedView = useRef<string | null>(null);

  useEffect(() => {
    if (threat && recordedView.current !== threat.slug) {
      recordLessonView(threat.slug);
      recordedView.current = threat.slug;
    }
  }, [slug, threat]);

  if (!threat) return <main className="page-shell"><div className="empty"><h1>Topic not found</h1><Link to="/threats">Return to the library</Link></div><Footer/></main>;

  const isOverview = threat.status === 'overview';
  const activeThreat = threat;
  const isSaved = progress.bookmarks.includes(threat.slug);
  const isComplete = progress.completed.some((item) => item.slug === threat.slug);
  const isExplored = progress.explored.some((item) => item.slug === threat.slug);
  const isRecorded = isOverview ? isExplored : isComplete;
  const content = threat.content;
  const progressLabel = isOverview ? t('markTopicExplored') : t('markLessonComplete');

  function recordProgress() {
    const updated = isOverview ? markTopicExplored(activeThreat.slug) : markLessonCompleted(activeThreat.slug);
    setMessage(updated
      ? (isOverview ? t('topicExploredSaved') : t('lessonCompletedSaved'))
      : (isOverview ? t('topicAlreadyExplored') : t('lessonAlreadyCompleted')));
  }

  return <main className="page-shell lesson-page">
    <div className="breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/threats">Explore threats</Link><span>/</span><span>{threat.name}</span></div>
    <header className="lesson-head">
      <div className="lesson-head-copy">
        <span className="section-kicker">{threat.category}{threat.minutes ? ` · ${threat.minutes} minute read` : ' · Topic overview'}</span>
        <h1>{threat.name}</h1><p>{threat.intro}</p>
        {isOverview && <p className="lesson-language-note">This topic is an English overview. A full reviewed lesson is not available yet.</p>}
        {i18n.language !== 'en' && <p className="lesson-language-note">{t('englishContentNotice')}</p>}
      </div>
      <div className="lesson-head-actions">
        <span className={`learning-status ${isRecorded ? 'is-recorded' : ''}`} aria-live="polite">{isOverview ? (isExplored ? t('topicExplored') : t('topicOverview')) : (isComplete ? t('lessonCompleted') : t('reviewedLesson'))}</span>
        {!isRecorded && <button className="button primary progress-action" onClick={recordProgress}>{progressLabel}<Check size={16}/></button>}
        <button className={`save-button ${isSaved ? 'saved' : ''}`} aria-pressed={isSaved} onClick={() => setMessage(toggleLessonBookmark(threat.slug) ? 'Saved to your reading list.' : 'Removed from your reading list.')}><Bookmark size={17} fill={isSaved ? 'currentColor' : 'none'}/>{isSaved ? 'Saved' : t('saveTopic')}</button>
      </div>
    </header>
    {message && <p className="action-message page-action-message" role="status">{message}</p>}

    <div className="lesson-layout">
      <aside className="lesson-aside"><span>IN THIS {content ? 'LESSON' : 'OVERVIEW'}</span>{content ? <><a href="#definition">Overview</a><a href="#timeline">How it unfolds</a><a href="#warning-signs">Warning signs</a><a href="#example">Fictional example</a><a href="#response">What you can do</a><a href="#knowledge-check">Knowledge check</a></> : <><a href="#overview">Topic overview</a><a href="#warning-signs">Warning signs</a><a href="#response">What you can do</a></>}<div className="reading-progress"><small>Progress is stored on this device.</small></div></aside>

      {content ? <article className="lesson-content published-lesson">
        <div className="fictional-note"><ShieldCheck size={18}/><span>Supportive reminder<br/><small>Being targeted is not your fault. These messages are designed to influence people.</small></span></div>
        <section id="definition"><h2>What is email phishing?</h2><p>{content.definition}</p><h3>Why it matters</h3><p>{content.whyItMatters}</p><p className="lesson-objective"><strong>What you’ll learn:</strong> {content.objectives.join(' · ')}</p></section>
        <section><h2>How it can work</h2><ol>{content.howItWorks.map((step) => <li key={step}>{step}</li>)}</ol><p>{content.manipulation}</p></section>
        <section id="timeline"><h2>A possible incident timeline</h2><ol className="incident-timeline">{content.timeline.map((step, index) => <li key={step.title}><span className="timeline-number">0{index + 1}</span><div><h3>{step.title}</h3><p>{step.detail}</p></div></li>)}</ol></section>
        <section id="warning-signs"><h2>Warning signs to consider</h2><p>One clue alone does not prove a message is unsafe. Consider the whole situation and verify unexpected requests through a separate, trusted route.</p><ul>{content.warningSigns.map((sign) => <li key={sign}>{sign}</li>)}</ul></section>
        <section id="example"><h2>Inspect a fictional email</h2><p>This invented message uses a reserved example domain. It is not a real delivery notice or a working link.</p><div className="example-message annotated-email"><div className="message-label"><span>FICTIONAL EXAMPLE</span><span>For learning only</span></div><p><strong>From:</strong> {content.fictionalEmail.sender}</p><p><strong>Subject:</strong> {content.fictionalEmail.subject}</p><blockquote>{content.fictionalEmail.body}</blockquote><div className="annotation-controls" aria-label="Select an email detail to inspect">{content.fictionalEmail.annotations.map((item, index) => <button key={item.label} aria-expanded={selectedAnnotation === index} onClick={() => setSelectedAnnotation(selectedAnnotation === index ? null : index)}>{item.label}</button>)}</div>{selectedAnnotation !== null && <p className="annotation-explanation" role="status">{content.fictionalEmail.annotations[selectedAnnotation].explanation}</p>}<p className="text-alternative"><strong>Text summary:</strong> an unexpected sender asks the recipient to act quickly, pay a small fee, and sign in.</p></div></section>
        <section><h2>What might happen?</h2><ul>{content.consequences.map((item) => <li key={item}>{item}</li>)}</ul><p>These are possible outcomes, not a claim that every suspicious message causes harm.</p></section>
        <section><h2>Prevention and verification</h2><ol>{content.prevention.map((item) => <li key={item}>{item}</li>)}</ol></section>
        <section id="response"><h2>If you received one—or already responded</h2><ol>{content.response.map((item) => <li key={item}>{item}</li>)}</ol><p>Use a trusted adult or support person if you are unsure what to do. You do not have to handle it alone.</p></section>
        <section><h2>Common misconceptions</h2>{content.misconceptions.map((item) => <div className="misconception" key={item.claim}><h3>{item.claim}</h3><p>{item.correction}</p></div>)}</section>
        <section id="knowledge-check" className="quiz-card"><span className="section-kicker">Quick knowledge check</span><h2>A fictional delivery email asks for an urgent fee. What is the safest first step?</h2>{['Open the email link before the offer expires','Check the delivery through the service’s official app or a contact route you already trust','Reply with your account password to confirm the delivery'].map((option, index) => <label className={`quiz-option ${answer === 1 && index === 1 ? 'correct' : ''} ${answer === index && index !== 1 ? 'incorrect' : ''}`} key={option}><input type="radio" name="email-phishing-check" checked={answer === index} onChange={() => setAnswer(index)}/>{option}{answer === 1 && index === 1 && <Check size={17}/>}</label>)}{answer !== null && <p className="quiz-feedback" role="status">{answer === 1 ? 'That is the safer choice. You verify without relying on the unexpected message.' : 'Try again. Avoid the message’s link and use a separate trusted route.'}</p>}</section>
        <section className="references"><h2>Sources and review</h2><p>Reviewed {threat.reviewedAt}. These references support the defensive guidance; the email example and timeline are fictional teaching materials.</p><ul>{threat.references.map((reference) => <li key={reference.url}><a href={reference.url} target="_blank" rel="noreferrer">{reference.title}</a> — {reference.publisher}</li>)}</ul></section>
        <div className="complete-action" id="progress-action">{isComplete ? <p className="completed-state" role="status"><Check size={17}/> {t('lessonCompleted')} — progress saved on this device.</p> : <><p>Finished reviewing this lesson? Record it to update your dashboard and learning paths.</p><button className="button primary" onClick={recordProgress}>{progressLabel} <Check size={16}/></button></>}</div>
      </article> : <article className="lesson-content overview-lesson">
        <div className="overview-status"><span className="content-status overview">Topic overview</span><p>This is an introductory overview. A full, reviewed lesson is still in development. Exploring it is tracked separately and will not count as a completed lesson.</p></div>
        <h2 id="overview">What to know</h2><p>{threat.intro}</p><h2 id="warning-signs">General warning signs</h2><p>Look at the context and verify unexpected requests independently; no single visual clue proves a message is safe or unsafe.</p><ul>{threat.signs.map((sign) => <li key={sign}>{sign}</li>)}</ul><div className="topic-overview-hint"><ShieldCheck size={18}/><p>Pause when something feels unexpected. Check the request through a separate source you already trust.</p></div><h2 id="response">What you can do</h2><ol>{threat.steps.map((step) => <li key={step}>{step}</li>)}</ol><h2>Related topics</h2><div className="related-links">{threat.related.map((relatedSlug) => {const related = threatBySlug(relatedSlug); return related ? <Link key={related.slug} to={`/threats/${related.slug}`}>{related.name}<ArrowRight size={15}/></Link> : null;})}</div>
        <div className="complete-action" id="progress-action">{isExplored ? <p className="completed-state" role="status"><Check size={17}/> {t('topicExplored')} — saved separately from completed lessons.</p> : <><p>Finished exploring this overview? Record it to update your topic and learning-path progress.</p><button className="button primary" onClick={recordProgress}>{progressLabel} <Check size={16}/></button></>}</div>
      </article>}
    </div>
    <Footer/>
  </main>;
}
