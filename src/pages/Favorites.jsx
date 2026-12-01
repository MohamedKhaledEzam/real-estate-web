import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import PropertyCard from "../components/PropertyCard";

export default function Favorites() {
  const { properties, favorites } = useApp();
  const savedProperties = properties.filter((property) => favorites.includes(property.id));

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-heading">
          <span className="eyebrow">Your shortlist</span>
          <h1>Saved properties</h1>
          <p>Keep the homes you like in one place.</p>
        </div>

        {savedProperties.length ? (
          <div className="property-grid">
            {savedProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>No saved properties yet</h2>
            <p>Tap the heart on any listing to add it to your shortlist.</p>
            <Link className="btn btn-primary" to="/properties">Browse properties</Link>
          </div>
        )}
      </div>
    </section>
  );
}
