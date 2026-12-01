import { useMemo, useState } from "react";
import { useApp } from "../context/AppContext";
import PropertyCard from "../components/PropertyCard";
import FilterBar from "../components/FilterBar";

export default function Properties() {
  const { properties } = useApp();
  const [filters, setFilters] = useState({
    search: "",
    city: "All",
    type: "All",
    purpose: "All",
    maxPrice: "",
  });

  const cities = useMemo(
    () => [...new Set(properties.map((property) => property.city))].sort(),
    [properties]
  );
  const types = useMemo(
    () => [...new Set(properties.map((property) => property.property_type))].sort(),
    [properties]
  );

  const filtered = properties.filter((property) => {
    const search = filters.search.toLowerCase();
    const matchesSearch =
      property.title.toLowerCase().includes(search) ||
      property.address.toLowerCase().includes(search);
    const matchesCity = filters.city === "All" || property.city === filters.city;
    const matchesType = filters.type === "All" || property.property_type === filters.type;
    const matchesPurpose = filters.purpose === "All" || property.purpose === filters.purpose;
    const matchesPrice = !filters.maxPrice || Number(property.price) <= Number(filters.maxPrice);
    return matchesSearch && matchesCity && matchesType && matchesPurpose && matchesPrice;
  });

  return (
    <section className="page-section">
      <div className="container">
        <div className="page-heading">
          <span className="eyebrow">Explore the market</span>
          <h1>Find your next property</h1>
          <p>Search homes for sale and rent across our listed cities.</p>
        </div>

        <FilterBar filters={filters} setFilters={setFilters} cities={cities} types={types} />

        <div className="results-bar">
          <strong>{filtered.length}</strong> propert{filtered.length === 1 ? "y" : "ies"} found
        </div>

        {filtered.length ? (
          <div className="property-grid">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h2>No properties match your filters</h2>
            <p>Try a different city, price range, or property type.</p>
            <button
              className="btn btn-primary"
              onClick={() => setFilters({ search: "", city: "All", type: "All", purpose: "All", maxPrice: "" })}
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
