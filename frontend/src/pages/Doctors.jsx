import React, { useState, useEffect } from "react";
import DoctorCard from "../components/DoctorCard";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/doctors.json")
      .then((response) => response.json())
      .then((data) => setDoctors(data))
      .catch((error) => console.log(error))
      .finally(() => setLoading(false));
  }, []);

  const filteredDoctors = doctors.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(search.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="bg-light py-5 min-vh-100">
      <div className="container">

        <h1 className="text-center text-success fw-bold mb-3">
          Our Doctors
        </h1>

        <p className="text-center text-secondary mb-4">
          Find the right doctor for your healthcare needs.
        </p>

        <div className="col-md-6 mx-auto mb-5">
          <input
            type="text"
            className="form-control form-control-lg rounded-pill shadow-sm"
            placeholder="Search for a doctor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <p className="text-center">Loading...</p>
        ) : (
          <div className="row g-4">
            {filteredDoctors.map((doctor) => (
              <div
                className="col-12 col-md-6 col-lg-4"
                key={doctor.id}
              >
                <DoctorCard doctor={doctor} />
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}

export default Doctors;