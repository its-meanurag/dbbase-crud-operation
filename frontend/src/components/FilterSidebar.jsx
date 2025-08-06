const FilterSidebar = ({ filters, setFilters }) => (
  <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-xs">
    <h2 className="text-xl font-bold mb-4">Filters</h2>

    <div className="mb-4">
      <p className="font-semibold mb-2">Venue Type</p>
      {["All", "Ballroom", "Retreat Center", "Loft", "Mansion", "Rooftop", "Barn"].map((type) => (
        <button
          key={type}
          onClick={() => setFilters({ ...filters, type })}
          className={`px-3 py-1 mr-2 mb-2 rounded-full border ${
            filters.type === type ? "bg-purple-600 text-white" : "bg-white"
          }`}
        >
          {type}
        </button>
      ))}
    </div>

    <div className="mb-4">
      <p className="font-semibold mb-2">Price Range</p>
      <input
        type="range"
        min="0"
        max="4000"
        step="100"
        value={filters.price}
        onChange={(e) => setFilters({ ...filters, price: e.target.value })}
        className="w-full"
      />
      <p className="text-sm mt-1">${filters.price}</p>
    </div>

<div>
      <p className="font-semibold mb-2">Capacity</p>
      <input
        type="range"
        min="0"
        max="500"
        step="50"
        value={filters.capacity}
        onChange={(e) => setFilters({ ...filters, capacity: e.target.value })}
        className="w-full"
      />
      <p className="text-sm mt-1">{filters.capacity}+ Guests</p>
    </div>
  </div>
);

export default FilterSidebar;