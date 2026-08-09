import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";
import "../styles/tripdetails.css";

export default function TripDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [trip, setTrip] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrip();
  }, []);

  const fetchTrip = async () => {
    try {
      const res = await API.get(`/trips/${id}`);

      setTrip(res.data);
    } catch (err) {
      toast.error("Unable to load trip.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="trip-details">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <img
        src={
          trip.coverImage ||
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80"
        }
        className="cover-image"
      />

      <h1>{trip.title}</h1>

      <h3>📍 {trip.destination}</h3>

      <p>⭐ {trip.rating}/5</p>

      <p>
        📅
        {new Date(trip.startDate).toLocaleDateString()}-
        {new Date(trip.endDate).toLocaleDateString()}
      </p>

      <div className="description">
        <h2>Description</h2>

        <p>{trip.description}</p>
      </div>

      <h2>Gallery</h2>

      <div className="gallery">
        {trip.photos?.map((image, index) => (
          <img key={index} src={image} alt="trip" />
        ))}
      </div>
    </div>
  );
}
