import { useNavigate } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaStar,
  FaEye,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

export default function TripCard({ trip, onEdit, onDelete }) {
  const navigate = useNavigate();

  const fallbackImage =
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80";

  const formatDate = (date) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const handleView = () => {
    navigate(`/trip/${trip._id}`);
  };

  const handleEdit = () => {
    onEdit(trip);
  };

  const handleDelete = () => {
    onDelete(trip._id);
  };

  return (
    <article className="trip-card">
      {/* Trip Image */}
      <div className="trip-image-wrapper">
        <img
          src={trip.coverImage || fallbackImage}
          alt={`${trip.title || "Trip"} travel memory`}
          className="trip-image"
          loading="lazy"
        />

        <div className="trip-rating-badge">
          <FaStar />
          <span>{trip.rating || 0}/5</span>
        </div>
      </div>

      {/* Trip Content */}
      <div className="trip-content">
        <div className="trip-heading">
          <h2>{trip.title || "Untitled Trip"}</h2>

          <div className="trip-destination">
            <FaMapMarkerAlt />
            <span>{trip.destination || "Destination not specified"}</span>
          </div>
        </div>

        <div className="trip-date">
          <FaCalendarAlt />

          <span>
            {formatDate(trip.startDate)}
            <span className="date-separator">→</span>
            {formatDate(trip.endDate)}
          </span>
        </div>

        {trip.description && (
          <p className="trip-description">{trip.description}</p>
        )}

        {/* Actions */}
        <div className="trip-actions">
          <button
            type="button"
            className="trip-btn view-btn"
            onClick={handleView}
          >
            <FaEye />
            <span>View</span>
          </button>

          <button
            type="button"
            className="trip-btn edit-btn"
            onClick={handleEdit}
          >
            <FaEdit />
            <span>Edit</span>
          </button>

          <button
            type="button"
            className="trip-btn delete-btn"
            onClick={handleDelete}
          >
            <FaTrash />
            <span>Delete</span>
          </button>
        </div>
      </div>
    </article>
  );
}
