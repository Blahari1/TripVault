export default function TripCard({
  trip,

  onEdit,

  onDelete,
}) {
  return (
    <div className="trip-card">
      <h2>{trip.title}</h2>

      <h4>{trip.destination}</h4>

      <p>
        {new Date(trip.startDate).toLocaleDateString()} - {new
        Date(trip.endDate).toLocaleDateString()}
      </p>

      <p>⭐ {trip.rating}</p>

      <p>{trip.description}</p>

      <div className="buttons">
        <button className="edit" onClick={() => onEdit(trip)}>
          Edit
        </button>

        <button className="delete" onClick={() => onDelete(trip._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
