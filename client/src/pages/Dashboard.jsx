import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import API from "../services/api";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import StatsCards from "../components/StatsCards";
import TripCard from "../components/TripCard";
import Loader from "../components/Loader";
import Footer from "../components/Footer";
import CreateTrip from "./CreateTrip";
import EditTrip from "./EditTrip";
import TripSkeleton from "../components/TripSkeleton";
import "../styles/dashboard.css";

export default function Dashboard() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");

  // Create Modal
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Edit Modal
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState(null);

  // Fetch Trips
  const fetchTrips = async () => {
    try {
      setLoading(true);

      const res = await API.get("/trips");

      setTrips(res.data);
    } catch (err) {
      console.error(err);

      toast.error("Unable to load trips.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrips();
  }, []);

  // Delete Trip
  const deleteTrip = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to permanently delete this trip?",
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/trips/${id}`);

      toast.success("Trip deleted successfully.");

      fetchTrips();
    } catch (err) {
      console.error(err);

      toast.error("Unable to delete trip.");
    }
  };

  // Edit Trip
  const editTrip = (trip) => {
    setSelectedTrip(trip);

    setShowEditModal(true);
  };

  // Search + Sort
  const filteredTrips = [...trips]
    .filter((trip) => {
      return (
        trip.title.toLowerCase().includes(search.toLowerCase()) ||
        trip.destination.toLowerCase().includes(search.toLowerCase())
      );
    })
    .sort((a, b) => {
      switch (sort) {
        case "oldest":
          return new Date(a.createdAt) - new Date(b.createdAt);

        case "rating-high":
          return b.rating - a.rating;

        case "rating-low":
          return a.rating - b.rating;

        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

  return (
    <div className="dashboard">
      <Sidebar />

      <div className="main">
        <Navbar />

        {/* Search & Sort */}

        <div className="dashboard-header">
          <div className="search-box">
            <input
              type="text"
              placeholder="🔍 Search trips..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="sort-box">
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Newest</option>

              <option value="oldest">Oldest</option>

              <option value="rating-high">Highest Rating</option>

              <option value="rating-low">Lowest Rating</option>
            </select>
          </div>
        </div>

        {/* Statistics */}

        <StatsCards trips={trips} />

        {/* Top Action */}

        <div className="top-actions">
          <button className="new-trip" onClick={() => setShowCreateModal(true)}>
            + New Trip
          </button>
        </div>

        {/* Trips */}

        {loading ? (
          <Loader />
        ) : filteredTrips.length === 0 ? (
          <div className="empty-state">
            <img
              src="https://cdn-icons-png.flaticon.com/512/854/854878.png"
              alt="No Trips"
            />

            <h2>No Trips Yet</h2>

            <p>
              Start creating your first travel memory by clicking
              <strong> + New Trip</strong>.
            </p>
          </div>
        ) : (
          <div className="trip-grid">
            {filteredTrips.map((trip) => (
              <TripCard
                key={trip._id}
                trip={trip}
                onDelete={deleteTrip}
                onEdit={editTrip}
              />
            ))}
          </div>
        )}
        <Footer />
      </div>

      {/* Create Trip Modal */}

      {showCreateModal && (
        <CreateTrip
          close={() => setShowCreateModal(false)}
          refresh={() => {
            fetchTrips();
            setShowCreateModal(false);
          }}
        />
      )}

      {/* Edit Trip Modal */}

      {showEditModal && (
        <EditTrip
          trip={selectedTrip}
          close={() => {
            setShowEditModal(false);
            setSelectedTrip(null);
          }}
          refresh={() => {
            fetchTrips();
            setShowEditModal(false);
            setSelectedTrip(null);
          }}
        />
      )}
    </div>
  );
}
