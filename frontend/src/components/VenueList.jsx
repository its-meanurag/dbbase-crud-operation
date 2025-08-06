import VenueCard from "./VenueCard";
import { venues } from "../db/venues";

const VenueList = ({ filters }) => {
  const filtered = venues.filter((venue) =>
    (filters.type === "All" || venue.type === filters.type) &&
    venue.price <= filters.price &&
    venue.capacity >= filters.capacity
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {filtered.map((venue) => (
        <VenueCard key={venue.id} venue={venue} />
      ))}
    </div>
  );
};

export default VenueList;