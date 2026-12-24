import { NavLink, Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar bg-white shadow-sm py-3">
      <div className="container">

        <Link
          to="/"
          className="navbar-brand text-success fw-bold fs-3"
        >
          ✚ CarePoint
        </Link>

        <div className="d-flex flex-wrap align-items-center gap-2">

          <NavLink
            to="/"
            className="btn btn-outline-success border-0 rounded-pill px-3"
          >
            Home
          </NavLink>

          <NavLink
            to="/doctors"
            className="btn btn-outline-success border-0 rounded-pill px-3"
          >
            Doctors
          </NavLink>

          <NavLink
            to="/profile"
            className="btn btn-outline-success border-0 rounded-pill px-3"
          >
            My Profile
          </NavLink>

          <Link
            to="/login"
            className="btn btn-outline-success rounded-pill px-4"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="btn btn-success rounded-pill px-4"
          >
            Register
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;