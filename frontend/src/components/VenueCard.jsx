const VenueCard = ({ venue }) => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden w-full max-w-sm">
    <div className="relative">
      <img src={venue.image} alt={venue.name} className="h-48 w-full object-cover" />
      <span className="absolute top-2 right-2 bg-purple-600 text-white text-sm px-2 py-1 rounded">
        ${venue.price}/day
      </span>
    </div>
    <div className="p-4">
      <p className="text-sm text-gray-500">{venue.location}</p>
      <h3 className="text-lg font-bold">{venue.name}</h3>
      <p className="text-sm text-gray-600">{venue.description}</p>
      <div className="flex justify-between items-center mt-4 text-sm">
        <span>👥 Up to {venue.capacity} guests</span>
        <span>⭐ {venue.rating}</span>
      </div>
    </div>
  </div>
);

export default VenueCard;