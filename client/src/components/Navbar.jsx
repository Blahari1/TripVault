import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/navbar.css";

export default function Navbar() {
  const { user } = useContext(AuthContext);
  const { toggleTheme } = useContext(ThemeContext);

  return (
    <nav className="navbar">
      {/* Left */}
      <div className="logo">
        🌍
        <span>TripVault</span>
      </div>

      {/* Center */}
      <div className="welcome">
        <h2>Welcome, {user?.name || "Traveler"} 👋</h2>
        <p>Explore your travel memories.</p>
      </div>

      {/* Right */}
      <div className="profile">
        <button
          className="theme-btn"
          onClick={toggleTheme}
          title="Toggle Theme"
        >
          🌙
        </button>

        <div className="user-avatar">
          {(user?.name || "T").charAt(0).toUpperCase()}
        </div>
      </div>
    </nav>
  );
}
