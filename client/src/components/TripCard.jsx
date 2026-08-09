import { useNavigate } from "react-router-dom";

export default function TripCard({ trip, onEdit, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="trip-card">
      <img
        src={
          trip.coverImage ||
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
        }
        alt={trip.title}
        className="trip-image"
      />

      <div className="trip-content">
        <h2>{trip.title}</h2>

        <h4>📍 {trip.destination}</h4>

        <p>
          📅{" "}
          {trip.startDate ? new Date(trip.startDate).toLocaleDateString() : ""}
          {" - "}
          {trip.endDate ? new Date(trip.endDate).toLocaleDateString() : ""}
        </p>

        <p>⭐ {trip.rating}/5</p>

        <p>{trip.description}</p>

        <div className="buttons">
          <button
            className="view"
            onClick={() => navigate(`/trip/${trip._id}`)}
          >
            View
          </button>

          <button className="edit" onClick={() => onEdit(trip)}>
            Edit
          </button>

          <button className="delete" onClick={() => onDelete(trip._id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
