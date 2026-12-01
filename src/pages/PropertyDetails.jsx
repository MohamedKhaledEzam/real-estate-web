import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { properties, favorites, toggleFavorite, addInquiry } = useApp();
  const property = properties.find((item) => String(item.id) === String(id));
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  if (!property) {
    return (
      <div className="container page-section">
        <div className="empty-state">
          <h2>Property not found</h2>
          <p>This listing may have been removed or the link is incorrect.</p>
          <Link className="btn btn-primary" to="/properties">Browse properties</Link>
        </div>
      </div>
    );
  }

  const saved = favorites.includes(property.id);

  const handleFavorite = () => {
    const result = toggleFavorite(property.id);
    if (!result.ok) navigate("/login");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError("Please fill in your name, email, and message.");
      return;
    }
    addInquiry({ ...form, property_id: property.id, property_title: property.title });
    setSent(true);
    setError("");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="breadcrumb">
          <Link to="/properties">Properties</Link>
          <span>/</span>
          <span>{property.title}</span>
        </div>

        <div className="details-grid">
          <div>
            <div className="details-image">
              <img src={property.image_url} alt={property.title} />
              <span className={`badge ${property.purpose === "rent" ? "badge-rent" : ""}`}>
                For {property.purpose}
              </span>
            </div>

            <div className="details-card">
              <div className="details-title-row">
                <div>
                  <p className="price price-large">
                    EGP {Number(property.price).toLocaleString()}
                    {property.purpose === "rent" && <span className="price-suffix"> / month</span>}
                  </p>
                  <h1>{property.title}</h1>
                  <p className="muted">{property.address}, {property.city}</p>
                </div>
                <button className={`btn ${saved ? "btn-primary" : "btn-outline"}`} onClick={handleFavorite}>
                  {saved ? "♥ Saved" : "♡ Save"}
                </button>
              </div>

              <div className="spec-grid">
                <div><span>Bedrooms</span><strong>{property.bedrooms || "—"}</strong></div>
                <div><span>Bathrooms</span><strong>{property.bathrooms}</strong></div>
                <div><span>Area</span><strong>{property.area} m²</strong></div>
                <div><span>Type</span><strong>{property.property_type}</strong></div>
              </div>

              <h2>About this property</h2>
              <p className="details-description">{property.description}</p>

              <h2>Location</h2>
              <div className="map-placeholder">
                <span>📍</span>
                <div>
                  <strong>{property.address}</strong>
                  <p>{property.city}, Egypt</p>
                </div>
              </div>
            </div>
          </div>

          <aside className="contact-card">
            <h2>Contact the owner</h2>
            <p className="muted">Send a message and ask about this property.</p>
            {sent ? (
              <div className="success-box">
                <strong>Inquiry sent successfully.</strong>
                <p>The owner will contact you using the details you provided.</p>
                <button className="btn btn-outline" onClick={() => setSent(false)}>Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="stack-form">
                <label>
                  Your name
                  <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Full name" />
                </label>
                <label>
                  Email address
                  <input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@example.com" />
                </label>
                <label>
                  Phone number
                  <input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="Optional" />
                </label>
                <label>
                  Message
                  <textarea rows="4" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="I would like to arrange a viewing..." />
                </label>
                {error && <p className="form-error">{error}</p>}
                <button className="btn btn-primary btn-block" type="submit">Send inquiry</button>
              </form>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
