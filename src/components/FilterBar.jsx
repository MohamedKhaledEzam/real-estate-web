export default function FilterBar({ filters, setFilters, cities, types }) {
  const update = (key, value) => setFilters((current) => ({ ...current, [key]: value }));

  return (
    <div className="filter-bar">
      <div className="filter-search">
        <label htmlFor="search">Search</label>
        <input
          id="search"
          type="search"
          placeholder="Search by title or address..."
          value={filters.search}
          onChange={(event) => update("search", event.target.value)}
        />
      </div>
      <div>
        <label htmlFor="city">City</label>
        <select id="city" value={filters.city} onChange={(event) => update("city", event.target.value)}>
          <option value="All">All cities</option>
          {cities.map((city) => <option key={city} value={city}>{city}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="type">Type</label>
        <select id="type" value={filters.type} onChange={(event) => update("type", event.target.value)}>
          <option value="All">All types</option>
          {types.map((type) => <option key={type} value={type}>{type}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="purpose">Purpose</label>
        <select id="purpose" value={filters.purpose} onChange={(event) => update("purpose", event.target.value)}>
          <option value="All">Buy or rent</option>
          <option value="sale">For sale</option>
          <option value="rent">For rent</option>
        </select>
      </div>
      <div>
        <label htmlFor="maxPrice">Max price</label>
        <input
          id="maxPrice"
          type="number"
          min="0"
          placeholder="Any"
          value={filters.maxPrice}
          onChange={(event) => update("maxPrice", event.target.value)}
        />
      </div>
      <button
        className="btn btn-ghost"
        onClick={() => setFilters({ search: "", city: "All", type: "All", purpose: "All", maxPrice: "" })}
      >
        Reset
      </button>
    </div>
  );
}
