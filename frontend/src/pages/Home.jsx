import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <section className="position-relative min-vh-100 d-flex align-items-center">

        <img
          src="/img.jpeg"
          alt="CarePoint Medical Clinic"
          className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
        />

        <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50"></div>

        <div className="container position-relative text-white">
          <div className="col-md-6">

            <h5>WELCOME TO CAREPOINT</h5>

            <h1 className="display-4 fw-bold">
              Personal care.
              <br />
              Made simple.
            </h1>

            <p className="fs-5 my-4">
              Find your doctor, explore specialties
              and book your next appointment easily.
            </p>

            <Link to="/doctors" className="btn btn-success btn-lg">
              Find a Doctor
            </Link>

            <a
              href="#patient-guide"
              className="btn btn-link text-white text-decoration-none"
            >
              Plan your visit
            </a>

          </div>
        </div>

      </section>

      <section id="patient-guide" className="container py-5">

        <div className="row g-4">

          <div className="col-md-5">

            <h6 className="text-success">
              PATIENT GUIDE
            </h6>

            <h2 className="display-6 fw-bold">
              Plan your visit.
            </h2>

          </div>

          <div className="col-md-7">

            <details className="border-bottom py-3">
              <summary>
                How do I choose a doctor?
              </summary>

              <p className="text-secondary mt-3">
                Visit our doctors page and search
                by name or specialty.
              </p>
            </details>

            <details className="border-bottom py-3">
              <summary>
                How can I book an appointment?
              </summary>

              <p className="text-secondary mt-3">
                Create an account, log in and select
                your doctor, date and time.
              </p>
            </details>

            <details className="border-bottom py-3">
              <summary>
                What should I bring?
              </summary>

              <p className="text-secondary mt-3">
                Bring your ID, insurance card
                and any relevant medical documents.
              </p>
            </details>

          </div>

        </div>

      </section>
    </>
  );
}

export default Home;