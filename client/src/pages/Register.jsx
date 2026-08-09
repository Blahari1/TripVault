import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaPlaneDeparture,
} from "react-icons/fa";
import toast from "react-hot-toast";

import API from "../services/api";

import "../styles/login.css";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    if (!form.name.trim()) {
      toast.error("Full name is required.");
      return false;
    }

    if (form.name.trim().length < 3) {
      toast.error("Name must contain at least 3 characters.");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email)) {
      toast.error("Please enter a valid email.");
      return false;
    }

    if (form.password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return false;
    }

    if (!/[A-Z]/.test(form.password)) {
      toast.error("Password must contain at least one uppercase letter.");
      return false;
    }

    if (!/[a-z]/.test(form.password)) {
      toast.error("Password must contain at least one lowercase letter.");
      return false;
    }

    if (!/[0-9]/.test(form.password)) {
      toast.error("Password must contain at least one number.");
      return false;
    }

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(form.password)) {
      toast.error("Password must contain at least one special character.");
      return false;
    }

    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match.");
      return false;
    }

    return true;
  };

  const register = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setLoading(true);

      await API.post("/auth/register", {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
      });

      toast.success("Registration Successful!");

      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration Failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      {/* Decorative Background */}

      <div className="circle one"></div>
      <div className="circle two"></div>
      <div className="circle three"></div>

      {/* Register Card */}

      <div className="login-card">
        <div className="logo-section">
          <div className="logo">
            <FaPlaneDeparture />
          </div>

          <h1>TripVault</h1>

          <p>Explore • Capture • Remember</p>
        </div>

        <h2>Create Account ✈️</h2>

        <span className="subtitle">
          Start your journey by creating your TripVault account.
        </span>

        <form onSubmit={register}>
          {/* Name */}

          <div className="input-box">
            <FaUser className="icon" />

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          {/* Email */}

          <div className="input-box">
            <FaEnvelope className="icon" />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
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

          {/* Confirm Password */}

          <div className="input-box">
            <FaLock className="icon" />

            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={handleChange}
            />

            <button
              type="button"
              className="eye-btn"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Register Button */}

          <button className="login-btn" type="submit" disabled={loading}>
            {loading ? (
              <>
                <span className="loader"></span>
                Creating Account...
              </>
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        <div className="divider">
          <span>OR</span>
        </div>

        <p className="bottom-text">
          Already have an account?
          <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
