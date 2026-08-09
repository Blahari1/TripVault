import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";
export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    API.get("/users/profile")
      .then((res) => setUser(res.data))
      .catch(console.error);
  }, []);

  if (!user) return <h2>Loading...</h2>;

  return (
    <div className="profile-page">
      <h1>My Profile</h1>

      <h2>{user.name}</h2>

      <p>@{user.username}</p>

      <p>{user.email}</p>

      <p>{user.bio}</p>
      <Link className="view-profile-btn" to={`/profile/${user.username}`}>
        View Public Profile
      </Link>
    </div>
  );
}
