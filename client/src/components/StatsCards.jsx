export default function StatsCards({ trips }) {
  const totalTrips = trips.length;

  const averageRating = trips.length
    ? (
        trips.reduce((sum, trip) => sum + (trip.rating || 0), 0) / trips.length
      ).toFixed(1)
    : 0;

  const destinations = new Set(trips.map((trip) => trip.destination)).size;

  return (
    <div className="stats">
      <div className="card">
        <h3>{totalTrips}</h3>

        <p>Total Trips</p>
      </div>

      <div className="card">
        <h3>{averageRating}</h3>

        <p>Average Rating</p>
      </div>

      <div className="card">
        <h3>{destinations}</h3>

        <p>Destinations</p>
      </div>
    </div>
  );
}
