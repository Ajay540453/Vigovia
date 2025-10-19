export const TripOverview = ({ trip }) => (
  <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white p-8 rounded-lg shadow-lg">
    <h2 className="text-3xl font-bold mb-4">{trip.title}</h2>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div>
        <p className="text-blue-100 text-sm">From</p>
        <p className="text-xl font-semibold">{trip.departureFrom}</p>
      </div>
      <div>
        <p className="text-blue-100 text-sm">To</p>
        <p className="text-xl font-semibold">{trip.destination}</p>
      </div>
      <div>
        <p className="text-blue-100 text-sm">Departure</p>
        <p className="text-xl font-semibold">{trip.departureDate}</p>
      </div>
      <div>
        <p className="text-blue-100 text-sm">Travelers</p>
        <p className="text-xl font-semibold">{trip.travelers} people</p>
      </div>
    </div>
  </div>
);