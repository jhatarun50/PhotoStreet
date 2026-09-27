import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import "./Home.css";

function Home() {
  return (
    <>
      <Navbar />

      <main className="home-page">
        <div className="home-container">

          <div className="home-header">
            <h1>
              From vision to final frame, your entire creative journey lives here.
            </h1>
          </div>

          <div className="home-cards">

            <Link to="/projects" className="home-card">
              <span>PROJECTS</span>
              <strong>3</strong>
              <p>Active projects</p>
            </Link>


            <Link to="/approvals" className="home-card">
              <span>APPROVALS</span>
              <strong>2</strong>
              <p>Waiting for your review</p>
            </Link>

            <Link to="/deliverables" className="home-card">
              <span>DELIVERABLES</span>
              <strong>12</strong>
              <p>Files available</p>
            </Link>

            <Link to="/invoices" className="home-card">
              <span>INVOICES</span>
              <strong>1</strong>
              <p>Payment pending</p>
            </Link>

          </div>

          <section className="whats-next">

            <div className="whats-next-header">
              <div>
                <span>YOUR NEXT STEPS</span>
                <h2>What's Next</h2>
              </div>
            </div>

            <div className="next-items">

              <div className="next-item">
                <div>
                  <span className="next-label">APPROVAL</span>

                  <h3>
                    Review Summer Collection 2026
                  </h3>

                  <p>
                    4 images are waiting for your approval.
                  </p>
                </div>

                <Link
                  to="/approvals"
                  className="next-action"
                >
                  REVIEW →
                </Link>
              </div>

              <div className="next-item">
                <div>
                  <span className="next-label">DELIVERY</span>

                  <h3>
                    Summer Collection 2026
                  </h3>

                  <p>
                    Delivery expected 25 Sep 2026.
                  </p>
                </div>

                <Link
                  to="/projects/1"
                  className="next-action"
                >
                  VIEW →
                </Link>
              </div>

            </div>

          </section>

        </div>
      </main>
    </>
  );
}

export default Home;