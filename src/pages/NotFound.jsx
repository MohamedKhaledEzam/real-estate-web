import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container page-section">
      <div className="empty-state">
        <span className="eyebrow">404</span>
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist or was moved.</p>
        <Link className="btn btn-primary" to="/">Back to home</Link>
      </div>
    </div>
  );
}
