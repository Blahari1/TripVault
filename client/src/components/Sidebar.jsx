import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

import { FaHome, FaMapMarkedAlt, FaSignOutAlt } from "react-icons/fa";

export default function Sidebar() {
  const navigate = useNavigate();

  const { logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();

    navigate("/login");
  };

  return (
    <div className="sidebar">
      <h2>🌍 TripVault</h2>

      <ul>
        <li>
          <FaHome />
          Dashboard
        </li>

        <li>
          <FaMapMarkedAlt />
          Trips
        </li>

        <li onClick={handleLogout}>
          <FaSignOutAlt />
          Logout
        </li>
      </ul>
    </div>
  );
}
