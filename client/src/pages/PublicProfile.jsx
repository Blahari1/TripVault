import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

import "../styles/publicProfile.css";

export default function PublicProfile() {
  const { username } = useParams();

  const [profile, setProfile] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, [username]);

  const fetchProfile = async () => {
    try {
      const res = await API.get(`/users/${username}`);

      setProfile(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!profile) {
    return <h2>User Not Found</h2>;
  }

  return (
    <div className="public-profile">
      <div className="profile-header">
        <div className="avatar">
          {profile.user.name.charAt(0).toUpperCase()}
        </div>

        <h1>{profile.user.name}</h1>

        <h3>@{profile.user.username}</h3>

        <p>{profile.user.bio}</p>
      </div>

      <h2>Travel Memories</h2>

      <div className="trip-grid">
        {profile.trips.map((trip) => (
          <div key={trip._id} className="trip-card">
            <img
              src={
                trip.coverImage ||
                "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
              }
              alt={trip.title}
            />

            <div className="trip-content">
              <h3>{trip.title}</h3>

              <p>{trip.destination}</p>

              <p>⭐ {trip.rating}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
