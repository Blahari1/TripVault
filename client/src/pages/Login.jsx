import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaPlaneDeparture,
} from "react-icons/fa";
import toast from "react-hot-toast";

import { AuthContext } from "../context/AuthContext";
import API from "../services/api";

import "../styles/login.css";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    if (!form.email.trim()) {
      toast.error("Email is required.");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email)) {
      toast.error("Enter a valid email address.");
      return false;
    }

    if (!form.password.trim()) {
      toast.error("Password is required.");
      return false;
    }

    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setLoading(true);

      const res = await API.post("/auth/login", {
        email: form.email,
        password: form.password,
      });

      login(res.data.user, res.data.token);

      if (remember) {
        localStorage.setItem("rememberEmail", form.email);
      } else {
        localStorage.removeItem("rememberEmail");
      }

      toast.success(`Welcome back ${res.data.user.name}!`);

      toast.success("Welcome Back!");

      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* Background Decorations */}

      <div className="circle one"></div>
      <div className="circle two"></div>
      <div className="circle three"></div>

      {/* Login Card */}

      <div className="login-card">
        <div className="logo-section">
          <div className="logo">
            <FaPlaneDeparture />
          </div>

          <h1>TripVault</h1>

          <p>Explore • Capture • Remember</p>
        </div>

        <h2>Welcome Back 👋</h2>

        <span className="subtitle">
          Sign in to continue your travel memories.
        </span>

        <form onSubmit={handleSubmit}>
          {/* Email */}

          <div className="input-box">
            <FaEnvelope className="icon" />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          {/* Password */}

          <div className="input-box">
            <FaLock className="icon" />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
            />

            <button
              type="button"
              className="eye-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Remember Me */}

          <div className="login-options">
            <label>
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              Remember Me
            </label>

            <button type="button" className="forgot-btn">
              Forgot Password?
            </button>
          </div>

          {/* Login Button */}

          <button className="login-btn" type="submit" disabled={loading}>
            {loading ? (
              <>
                <span className="loader"></span>
                Signing In...
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>

        <div className="divider">
          <span>OR</span>
        </div>

        <p className="bottom-text">
          Don't have an account?
          <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}
