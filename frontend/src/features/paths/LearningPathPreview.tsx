import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { learningPaths } from '../../content/learningPaths';
import { useLearningProgress } from '../../services/progress';
import { summarizeProgress } from '../progress/selectors';

export default function LearningPathPreview() {
  const progress = summarizeProgress(useLearningProgress());

  return <div className="path-list">{learningPaths.slice(0, 3).map((path, index) => {
    const pathProgress = progress.byPath.find((item) => item.slug === path.slug);
    return <Link to={`/threats?path=${path.slug}`} className="path-row" key={path.slug}>
      <span>{String(index + 1).padStart(2, '0')}</span>
      <div><strong>{path.name}</strong><small>{path.description}</small></div>
      <span className="path-row-progress">{pathProgress?.progressed ?? 0}/{pathProgress?.total ?? path.topicSlugs.length}</span>
      <ArrowRight size={18}/>
    </Link>;
  })}<Link to="/dashboard" className="path-all-link">View all 8 learning paths <ArrowRight size={15}/></Link></div>;
}
