import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer
      className="text-white py-4"
      style={{ backgroundColor: "#333433" }}
    >
      <div className="container">

        <div className="row">

          <div className="col-md-6 mb-3">
            <h4>CarePoint</h4>
            <p>
              Your health is our priority.
              Find your doctor and book your appointment easily.
            </p>
          </div>

          <div className="col-md-6 mb-3">
            <h5>Contact Us</h5>
            <p>Email: info@doctorcard.example</p>
            <p>Germany</p>
          </div>

        </div>

        <hr />

        <div className="text-center mb-3">

          <Link to="/" className="text-white text-decoration-none mx-3">
            Home
          </Link>

          <Link to="/doctors" className="text-white text-decoration-none mx-3">
            Doctors
          </Link>

          <Link to="/login" className="text-white text-decoration-none mx-3">
            Login
          </Link>

        </div>

        <p className="text-center mb-0">
          © 2026 DoctorCard. All rights reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;