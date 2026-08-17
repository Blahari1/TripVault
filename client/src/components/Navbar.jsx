import { useContext } from "react";
import { FaMoon, FaSun, FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";

import "../styles/navbar.css";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  const navigate = useNavigate();

  const handleProfile = () => {
    navigate("/profile");
  };

  const handleLogout = () => {
    logout();

    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-welcome">
        <h1>Welcome back, {user?.name || "Traveler"} 👋</h1>

        <p>Explore your travel memories.</p>
      </div>

      <div className="navbar-actions">
        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title="Toggle theme"
        >
          {theme === "dark" ? <FaSun /> : <FaMoon />}
        </button>

        <button
          type="button"
          className="navbar-profile"
          onClick={handleProfile}
        >
          <FaUserCircle />

          <span>{user?.name || "Traveler"}</span>
        </button>

        <button type="button" className="navbar-logout" onClick={handleLogout}>
          <FaSignOutAlt />

          <span>Logout</span>
        </button>
      </div>
    </header>
  );
}
