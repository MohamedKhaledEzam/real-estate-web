import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand footer-brand">
            <span className="brand-mark">EH</span>
            <span>EstateHub</span>
          </div>
          <p className="muted footer-text">
            A simpler way to discover homes, apartments, and investment properties.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/properties">All properties</Link>
          <Link to="/properties?purpose=sale">Buy a home</Link>
          <Link to="/properties?purpose=rent">Rent a home</Link>
        </div>
        <div>
          <h4>Account</h4>
          <Link to="/login">Log in</Link>
          <Link to="/register">Create account</Link>
          <Link to="/favorites">Saved homes</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <p className="muted">hello@estatehub.demo</p>
          <p className="muted">Mansoura, Egypt</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} EstateHub. Final project demo.</span>
        <span>Built with React.</span>
      </div>
    </footer>
  );
}
