import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="container section-pad">
      <div className="empty-state-card">
        <Compass size={48} className="empty-icon" aria-hidden="true" />
        <span className="section-eyebrow">Error 404</span>
        <h1>Page Not Found</h1>
        <p>The page you are looking for does not exist or may have been moved.</p>
        <div className="empty-state-actions">
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
          <Link to="/products" className="btn btn-outline">
            Browse Catalog
          </Link>
        </div>
      </div>
    </div>
  );
}
