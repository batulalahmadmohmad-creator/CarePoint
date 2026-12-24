import { useState } from "react";
import { useNavigate } from "react-router";
import { Link } from "react-router";
import axios from "axios";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleLogin() {
    axios
      .post(
        `${import.meta.env.VITE_API_URL}/auth/login`, // http://localhost:3000/api/auth/login
        { email, password },
        { withCredentials: true },
      )
      .then((response) => {
        if (response.data.role === "doctor") {
          navigate("/doctor");
        } else {
          navigate("/patient");
        }
      });
  }

  return (
    <div className="container py-5">
      <div className="row g-0 bg-white rounded-4 shadow-sm overflow-hidden">

       

        <div className="col-md-6 bg-success-subtle p-4 p-lg-5 d-flex flex-column justify-content-between">

          <div className="text-success fw-bold fs-3 mb-4">
            ✚ CarePoint
          </div>

          <div>
            <span className="text-success fw-semibold">
              YOUR HEALTH. OUR PRIORITY.
            </span>

            <h1 className="fw-bold my-4">
              Healthcare made simple, for everyone.
            </h1>

            <p className="text-secondary mb-4">
              Connect with doctors, book appointments,
              and manage your healthcare in one place.
            </p>

            <div className="bg-white rounded-3 p-4 d-flex align-items-center gap-3">

              <div className="text-success fs-2">
                ♡
              </div>

              <div>
                <strong>Your health, organized.</strong>

                <span className="d-block text-secondary">
                  Simple booking. Better care.
                </span>
              </div>

            </div>
          </div>

          <small className="text-secondary mt-4">
            © 2026 CarePoint
          </small>

        </div>


        <div className="col-md-6 p-4 p-lg-5">

          <div>

            <div className="text-success fw-bold fs-3 mb-4">
              ✚ CarePoint
            </div>

            <span className="text-success fw-semibold">
              WELCOME BACK
            </span>

            <h2 className="fw-bold mt-2">
              Sign in to your account
            </h2>

            <p className="text-secondary mb-4">
              Enter your details to access your dashboard.
            </p>

            <label className="form-label fw-semibold">
              Email address
            </label>

            <input
              type="email"
              className="form-control form-control-lg rounded-3 mb-3"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label className="form-label fw-semibold">
              Password
            </label>

            <input
              type="password"
              className="form-control form-control-lg rounded-3 mb-4"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              className="btn btn-success btn-lg rounded-3 w-100"
              onClick={handleLogin}
            >
              Sign in
            </button>

            <p className="text-center text-secondary mt-4">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-success fw-bold"
              >
                Create account
              </Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;