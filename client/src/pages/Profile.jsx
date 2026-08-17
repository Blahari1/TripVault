import { useContext, useEffect, useMemo, useState } from "react";
import {
  FaAt,
  FaCalendarAlt,
  FaEnvelope,
  FaGlobe,
  FaMapMarkerAlt,
  FaPlaneDeparture,
  FaStar,
  FaUserCircle,
  FaArrowRight,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { AuthContext } from "../context/AuthContext";

import API from "../services/api";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

import "../styles/profile.css";

export default function Profile() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [trips, setTrips] = useState([]);
  const [loadingTrips, setLoadingTrips] = useState(true);

  const username =
    user?.username ||
    user?.name?.toLowerCase().replace(/\s+/g, "") ||
    "traveler";

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const response = await API.get("/trips");

        setTrips(Array.isArray(response.data) ? response.data : []);
      } catch (error) {
        console.error("Unable to load profile trips:", error);

        toast.error("Unable to load your travel statistics.");
      } finally {
        setLoadingTrips(false);
      }
    };

    fetchTrips();
  }, []);

  const statistics = useMemo(() => {
    const totalTrips = trips.length;

    const destinations = new Set(
      trips
        .map((trip) => trip.destination?.trim().toLowerCase())
        .filter(Boolean),
    ).size;

    const ratings = trips
      .map((trip) => Number(trip.rating))
      .filter((rating) => !Number.isNaN(rating));

    const averageRating =
      ratings.length > 0
        ? (
            ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length
          ).toFixed(1)
        : "0.0";

    return {
      totalTrips,
      destinations,
      averageRating,
    };
  }, [trips]);

  const recentTrips = [...trips]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 3);

  const handlePublicProfile = () => {
    navigate(`/profile/${username}`);
  };

  const handleDashboard = () => {
    navigate("/dashboard");
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main profile-main">
        <Navbar />

        <main className="profile-page">
          {/* ==================================================
              PAGE HEADER
          ================================================== */}

          <section className="profile-page-header">
            <div>
              <span className="profile-eyebrow">Account</span>

              <h1>My Profile</h1>

              <p>Your personal space for managing your TripVault journey.</p>
            </div>

            <button
              type="button"
              className="profile-header-btn"
              onClick={handleDashboard}
            >
              ← Back to Dashboard
            </button>
          </section>

          {/* ==================================================
              PROFILE HERO
          ================================================== */}

          <section className="profile-hero">
            <div className="profile-hero-background">
              <div className="profile-hero-pattern"></div>
            </div>

            <div className="profile-hero-content">
              <div className="profile-avatar">
                <FaUserCircle />
              </div>

              <div className="profile-identity">
                <h2>{user?.name || "Traveler"}</h2>

                <div className="profile-username">
                  <FaAt />

                  <span>{username}</span>
                </div>

                <div className="profile-member">
                  <FaCalendarAlt />

                  <span>TripVault traveler</span>
                </div>
              </div>

              <button
                type="button"
                className="profile-public-btn"
                onClick={handlePublicProfile}
              >
                <FaGlobe />
                View Public Profile
                <FaArrowRight />
              </button>
            </div>
          </section>

          {/* ==================================================
              STATISTICS
          ================================================== */}

          <section className="profile-stats">
            <div className="profile-stat-card">
              <div className="profile-stat-icon trips-icon">
                <FaPlaneDeparture />
              </div>

              <div>
                <strong>{loadingTrips ? "—" : statistics.totalTrips}</strong>

                <span>Total Trips</span>
              </div>
            </div>

            <div className="profile-stat-card">
              <div className="profile-stat-icon destination-icon">
                <FaMapMarkerAlt />
              </div>

              <div>
                <strong>{loadingTrips ? "—" : statistics.destinations}</strong>

                <span>Destinations</span>
              </div>
            </div>

            <div className="profile-stat-card">
              <div className="profile-stat-icon rating-icon">
                <FaStar />
              </div>

              <div>
                <strong>{loadingTrips ? "—" : statistics.averageRating}</strong>

                <span>Average Rating</span>
              </div>
            </div>
          </section>

          {/* ==================================================
              PROFILE CONTENT
          ================================================== */}

          <section className="profile-content-grid">
            {/* ACCOUNT INFORMATION */}

            <div className="profile-info-card">
              <div className="profile-card-header">
                <div>
                  <span>Personal Information</span>

                  <h2>Account Details</h2>
                </div>
              </div>

              <div className="profile-info-list">
                <div className="profile-info-item">
                  <div className="profile-info-icon">
                    <FaUserCircle />
                  </div>

                  <div>
                    <span>Full Name</span>

                    <strong>{user?.name || "Not available"}</strong>
                  </div>
                </div>

                <div className="profile-info-item">
                  <div className="profile-info-icon">
                    <FaAt />
                  </div>

                  <div>
                    <span>Username</span>

                    <strong>@{username}</strong>
                  </div>
                </div>

                <div className="profile-info-item">
                  <div className="profile-info-icon">
                    <FaEnvelope />
                  </div>

                  <div>
                    <span>Email Address</span>

                    <strong>{user?.email || "Not available"}</strong>
                  </div>
                </div>

                <div className="profile-info-item">
                  <div className="profile-info-icon">
                    <FaGlobe />
                  </div>

                  <div>
                    <span>Profile Visibility</span>

                    <strong>Public</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* TRAVEL SUMMARY */}

            <div className="profile-info-card">
              <div className="profile-card-header">
                <div>
                  <span>Travel Overview</span>

                  <h2>Your Journey</h2>
                </div>

                <FaPlaneDeparture />
              </div>

              {trips.length === 0 && !loadingTrips ? (
                <div className="profile-no-trips">
                  <div>🗺️</div>

                  <h3>No trips yet</h3>

                  <p>
                    Start building your travel story by adding your first trip.
                  </p>

                  <button type="button" onClick={() => navigate("/dashboard")}>
                    Create Your First Trip
                  </button>
                </div>
              ) : (
                <div className="profile-travel-summary">
                  <div className="travel-summary-item">
                    <span>Trips recorded</span>

                    <strong>
                      {loadingTrips
                        ? "Loading..."
                        : `${statistics.totalTrips} ${
                            statistics.totalTrips === 1 ? "trip" : "trips"
                          }`}
                    </strong>
                  </div>

                  <div className="travel-summary-item">
                    <span>Places explored</span>

                    <strong>
                      {loadingTrips
                        ? "Loading..."
                        : `${statistics.destinations} ${
                            statistics.destinations === 1
                              ? "destination"
                              : "destinations"
                          }`}
                    </strong>
                  </div>

                  <div className="travel-summary-item">
                    <span>Travel rating</span>

                    <strong>⭐ {statistics.averageRating}/5</strong>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* ==================================================
              RECENT TRIPS
          ================================================== */}

          <section className="profile-recent-section">
            <div className="profile-section-heading">
              <div>
                <span>Travel Memories</span>

                <h2>Recent Trips</h2>
              </div>

              {trips.length > 0 && (
                <button type="button" onClick={() => navigate("/dashboard")}>
                  View All Trips
                  <FaArrowRight />
                </button>
              )}
            </div>

            {loadingTrips ? (
              <div className="profile-loading">
                Loading your recent trips...
              </div>
            ) : recentTrips.length === 0 ? (
              <div className="profile-empty-trips">
                <span>🌍</span>

                <h3>Your travel memories will appear here</h3>

                <p>
                  Add your first trip to start creating your personal travel
                  journal.
                </p>
              </div>
            ) : (
              <div className="profile-recent-grid">
                {recentTrips.map((trip) => (
                  <article className="profile-trip-mini-card" key={trip._id}>
                    <img
                      src={
                        trip.coverImage ||
                        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
                      }
                      alt={trip.title || "Travel memory"}
                    />

                    <div className="profile-trip-mini-content">
                      <h3>{trip.title || "Untitled Trip"}</h3>

                      <p>
                        <FaMapMarkerAlt />

                        {trip.destination || "Unknown destination"}
                      </p>

                      <div className="profile-trip-meta">
                        <span>
                          <FaCalendarAlt />

                          {formatDate(trip.startDate)}
                        </span>

                        <span>
                          <FaStar />
                          {trip.rating || 0}/5
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}
