import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import PropertyCard from "../components/PropertyCard";

export default function Home() {
  const { properties } = useApp();
  const featured = properties.filter((property) => property.featured).slice(0, 3);
  const display = featured.length ? featured : properties.slice(0, 3);

  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Find a place that feels like you</span>
            <h1>Your next home is closer than you think.</h1>
            <p>
              Browse verified homes, compare neighborhoods, and connect directly
              with property owners across Egypt.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/properties">Browse properties</Link>
              <Link className="btn btn-outline" to="/register">Create an account</Link>
            </div>
            <div className="hero-stats">
              <div><strong>{properties.length}+</strong><span>Listings</span></div>
              <div><strong>3</strong><span>Cities</span></div>
              <div><strong>100%</strong><span>Free to browse</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80"
              alt="Modern living room"
            />
            <div className="hero-float-card">
              <span className="float-label">Featured home</span>
              <strong>Modern apartment in Mansoura</strong>
              <span className="muted">3 beds · 2 baths · 145 m²</span>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Handpicked for you</span>
              <h2>Featured properties</h2>
            </div>
            <Link className="text-link" to="/properties">View all properties →</Link>
          </div>
          <div className="property-grid">
            {display.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      <section className="page-section how-section">
        <div className="container">
          <div className="section-heading centered">
            <div>
              <span className="eyebrow">Simple by design</span>
              <h2>How EstateHub works</h2>
            </div>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <span className="step-number">01</span>
              <h3>Search with purpose</h3>
              <p>Filter by city, price, property type, and the number of rooms you need.</p>
            </div>
            <div className="step-card">
              <span className="step-number">02</span>
              <h3>Compare clearly</h3>
              <p>See the full property details, photos, and location before you decide.</p>
            </div>
            <div className="step-card">
              <span className="step-number">03</span>
              <h3>Connect directly</h3>
              <p>Send an inquiry and keep your favorite homes in one shortlist.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container cta-section">
        <div>
          <span className="eyebrow">Ready when you are</span>
          <h2>Start your property search today.</h2>
          <p>Create a free account to save homes and contact property owners.</p>
        </div>
        <Link className="btn btn-light" to="/register">Get started free</Link>
      </section>
    </>
  );
}
