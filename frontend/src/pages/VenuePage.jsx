import React from 'react'
import FilterSidebar from "../components/FilterSidebar";
import VenueList from "../components/VenueList";
import { useState } from 'react';



function VenuePage() {
   const [filters, setFilters] = useState({
    type: "All",
    price: 4000,
    capacity: 0,
  });

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-purple-600">VenueKart</h1>
        <button className="bg-purple-600 text-white px-4 py-2 rounded-full">Book Now</button>
      </header>

      <div className="flex gap-8">
        <FilterSidebar filters={filters} setFilters={setFilters} />
        <VenueList filters={filters} />
      </div>
    </div>
  );

}

export default VenuePage
