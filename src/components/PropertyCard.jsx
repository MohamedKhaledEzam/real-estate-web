import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function PropertyCard({ property }) {
  const { user, favorites, toggleFavorite } = useApp();
  const navigate = useNavigate();
  const saved = favorites.includes(property.id);

  const handleFavorite = (event) => {
    event.preventDefault();
    const result = toggleFavorite(property.id);
    if (!result.ok) {
      navigate("/login");
    }
  };

  return (
    <article className="property-card">
      <Link to={`/properties/${property.id}`} className="card-link">
        <div className="card-image">
          <img src={property.image_url} alt={property.title} loading="lazy" />
          <span className={`badge ${property.purpose === "rent" ? "badge-rent" : ""}`}>
            For {property.purpose}
          </span>
          <button
            className={`favorite-btn ${saved ? "saved" : ""}`}
            onClick={handleFavorite}
            aria-label={saved ? "Remove from favorites" : "Save property"}
            title={user ? "Save property" : "Log in to save"}
          >
            {saved ? "♥" : "♡"}
          </button>
        </div>
        <div className="card-body">
          <p className="price">
            EGP {Number(property.price).toLocaleString()}
            {property.purpose === "rent" && <span className="price-suffix"> / month</span>}
          </p>
          <h3>{property.title}</h3>
          <p className="muted card-location">{property.city} · {property.property_type}</p>
          <div className="card-specs">
            {property.bedrooms > 0 && <span>{property.bedrooms} beds</span>}
            <span>{property.bathrooms} baths</span>
            <span>{property.area} m²</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
