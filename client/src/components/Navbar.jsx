import { FaPlaneDeparture, FaUserCircle } from "react-icons/fa";

import "./../styles/navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <FaPlaneDeparture />

        <span>TripVault</span>
      </div>

      <div className="profile">
        <FaUserCircle />

        <span>Lahari</span>
      </div>
    </nav>
  );
}
