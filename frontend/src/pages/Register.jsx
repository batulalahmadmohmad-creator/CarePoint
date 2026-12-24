import { useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient");

  function handleRegister() {
    axios
      .post(`${import.meta.env.VITE_API_URL}/auth/register`, {
        name,
        email,
        password,
        role,
      })
      .then(() => navigate("/login"));
  }

  return (
    <div className="container py-5">

      <div className="row g-0 border rounded-4 shadow-sm overflow-hidden">

        <div className="col-md-6 position-relative d-none d-md-block">

          <img
            src="/register.png"
            alt="CarePoint healthcare"
            className="position-absolute w-100 h-100 object-fit-cover"
          />

          <div className="position-absolute bottom-0 start-0 w-100 bg-success text-white p-4">

            <h4 className="fw-bold">
              ✚ CarePoint
            </h4>

            <h2 className="fw-bold mt-3">
              Your health. Your future.
            </h2>

            <p className="mb-0">
              Better healthcare starts with you.
            </p>

          </div>

        </div>

        <div className="col-md-6 bg-white p-4 p-lg-5">

          <span className="text-success fw-semibold">
            WELCOME TO CAREPOINT
          </span>

          <h2 className="fw-bold mt-3">
            Create your account
          </h2>

          <p className="text-secondary mb-4">
            Start your healthcare journey.
          </p>

          <label className="form-label fw-semibold">
            Full Name
          </label>

          <input
            className="form-control form-control-lg mb-3"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label className="form-label fw-semibold">
            Email Address
          </label>

          <input
            type="email"
            className="form-control form-control-lg mb-3"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="form-label fw-semibold">
            Password
          </label>

          <input
            type="password"
            className="form-control form-control-lg mb-3"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <label className="form-label fw-semibold">
            Register As
          </label>

          <select
            className="form-select form-select-lg mb-4"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
          </select>

          <button
            className="btn btn-success btn-lg w-100"
            onClick={handleRegister}
          >
            Create Account
          </button>

          <p className="text-center text-secondary mt-4 mb-0">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-success fw-bold text-decoration-none"
            >
              Sign In
            </Link>
          </p>

        </div>

      </div>
    </div>
  );
}

export default Register;