import { Link } from 'react-router-dom';

export default function Footer() {
  return <footer className="footer">
    <div className="footer-brand">cyberlens<span className="brand-dot">.</span><p>Clearer thinking for a safer digital life.</p></div>
    <nav className="footer-links" aria-label="Footer navigation">
      <Link to="/threats">Explore threats</Link>
      <Link to="/dashboard">My learning</Link>
      <Link to="/saved">Saved</Link>
      <Link to="/help">Get help</Link>
    </nav>
    <small>Learning resource, not emergency support. Examples are fictional and educational.</small>
  </footer>;
}
