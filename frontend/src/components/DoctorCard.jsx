import { Link } from "react-router-dom";

function DoctorCard({ doctor }) {
  return (
    <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">

      <div className="ratio ratio-4x3">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="object-fit-cover"
        />
      </div>

      <div className="card-body p-4">

        <p className="text-success fw-semibold mb-2">
          {doctor.specialty}
        </p>

        <h4 className="fw-bold">
          {doctor.name}
        </h4>

        <p className="text-secondary">
          View doctor information and book your appointment.
        </p>

        <Link
          to={`/doctors/${doctor.id}`}
          className="btn btn-success w-100 rounded-3"
        >
          View Details →
        </Link>

      </div>
    </div>
  );
}

export default DoctorCard;