import { useState } from "react";
import { useApp } from "../context/AppContext";

const emptyForm = {
  title: "",
  description: "",
  price: "",
  purpose: "sale",
  property_type: "Apartment",
  city: "",
  address: "",
  bedrooms: 1,
  bathrooms: 1,
  area: "",
  image_url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
};

export default function AdminDashboard() {
  const { properties, inquiries, addProperty, updateProperty, deleteProperty } = useApp();
  const [tab, setTab] = useState("properties");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const startEdit = (property) => {
    setForm({ ...property });
    setEditingId(property.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price),
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms),
      area: Number(form.area),
    };
    if (editingId) {
      updateProperty(editingId, payload);
    } else {
      addProperty(payload);
    }
    resetForm();
  };

  return (
    <section className="page-section">
      <div className="container">
        <div className="dashboard-heading">
          <div>
            <span className="eyebrow">Admin workspace</span>
            <h1>Dashboard</h1>
            <p>Manage listings and review incoming inquiries.</p>
          </div>
          <button className="btn btn-primary" onClick={() => { setShowForm(true); setEditingId(null); setForm(emptyForm); }}>
            + Add property
          </button>
        </div>

        <div className="dashboard-stats">
          <div><span>Total listings</span><strong>{properties.length}</strong></div>
          <div><span>For sale</span><strong>{properties.filter((property) => property.purpose === "sale").length}</strong></div>
          <div><span>For rent</span><strong>{properties.filter((property) => property.purpose === "rent").length}</strong></div>
          <div><span>Inquiries</span><strong>{inquiries.length}</strong></div>
        </div>

        {showForm && (
          <div className="admin-form-card">
            <div className="section-heading">
              <h2>{editingId ? "Edit property" : "Add a new property"}</h2>
              <button className="btn btn-ghost btn-small" onClick={resetForm}>Cancel</button>
            </div>
            <form className="admin-form" onSubmit={handleSubmit}>
              <label>Title<input required value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} /></label>
              <label>Price (EGP)<input required type="number" min="0" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} /></label>
              <label>Purpose<select value={form.purpose} onChange={(event) => setForm({ ...form, purpose: event.target.value })}><option value="sale">For sale</option><option value="rent">For rent</option></select></label>
              <label>Property type<select value={form.property_type} onChange={(event) => setForm({ ...form, property_type: event.target.value })}><option>Apartment</option><option>Villa</option><option>Studio</option><option>Duplex</option><option>Chalet</option><option>Townhouse</option><option>Office</option></select></label>
              <label>City<input required value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} /></label>
              <label>Address<input required value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} /></label>
              <label>Bedrooms<input type="number" min="0" value={form.bedrooms} onChange={(event) => setForm({ ...form, bedrooms: event.target.value })} /></label>
              <label>Bathrooms<input type="number" min="1" value={form.bathrooms} onChange={(event) => setForm({ ...form, bathrooms: event.target.value })} /></label>
              <label>Area (m²)<input required type="number" min="1" value={form.area} onChange={(event) => setForm({ ...form, area: event.target.value })} /></label>
              <label className="full">Image URL<input required value={form.image_url} onChange={(event) => setForm({ ...form, image_url: event.target.value })} /></label>
              <label className="full">Description<textarea required rows="4" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label>
              <button className="btn btn-primary full" type="submit">{editingId ? "Save changes" : "Publish property"}</button>
            </form>
          </div>
        )}

        <div className="tabs">
          <button className={tab === "properties" ? "active" : ""} onClick={() => setTab("properties")}>Properties</button>
          <button className={tab === "inquiries" ? "active" : ""} onClick={() => setTab("inquiries")}>Inquiries ({inquiries.length})</button>
        </div>

        {tab === "properties" ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Property</th><th>City</th><th>Price</th><th>Purpose</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {properties.map((property) => (
                  <tr key={property.id}>
                    <td><strong>{property.title}</strong><span className="table-sub">{property.property_type}</span></td>
                    <td>{property.city}</td>
                    <td>EGP {Number(property.price).toLocaleString()}</td>
                    <td><span className={`badge ${property.purpose === "rent" ? "badge-rent" : ""}`}>For {property.purpose}</span></td>
                    <td className="table-actions">
                      <button className="btn btn-ghost btn-small" onClick={() => startEdit(property)}>Edit</button>
                      <button className="btn btn-danger btn-small" onClick={() => { if (window.confirm("Delete this property?")) deleteProperty(property.id); }}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="inquiry-list">
            {inquiries.length === 0 ? (
              <div className="empty-state"><h2>No inquiries yet</h2><p>Messages from property pages will appear here.</p></div>
            ) : (
              inquiries.map((inquiry) => (
                <div className="inquiry-card" key={inquiry.id}>
                  <div className="inquiry-head">
                    <div>
                      <strong>{inquiry.name}</strong>
                      <p className="muted">{inquiry.email} {inquiry.phone && `· ${inquiry.phone}`}</p>
                    </div>
                    <span className="badge">New</span>
                  </div>
                  <p className="inquiry-property">About: {inquiry.property_title}</p>
                  <p>{inquiry.message}</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}
