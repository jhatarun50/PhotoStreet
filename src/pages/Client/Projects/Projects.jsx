import { Link } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import "./Projects.css";

function Projects() {
  return (
    <>
      <Navbar />

      <main className="projects-page">
        <div className="projects-container">

          <div className="projects-header">
            <div>
              <h1>Your Projects</h1>

              <p className="projects-subtitle">
                Track your shoots, creative work, and final deliveries
                in one place.
              </p>
            </div>

            <Link
              to="/new-project"
              className="new-project-btn"
            >
              + New Project
            </Link>
          </div>

          <div className="project-stats">

            <Link
              to="/active-projects"
              className="project-stat"
            >
              <span>ACTIVE</span>
              <strong>3</strong>
              <p>Projects in progress</p>
            </Link>

            <Link
              to="/upcoming-projects"
              className="project-stat"
            >
              <span>UPCOMING</span>
              <strong>1</strong>
              <p>Upcoming shoot</p>
            </Link>

            <Link
              to="/completed-projects"
              className="project-stat"
            >
              <span>COMPLETED</span>
              <strong>8</strong>
              <p>Projects completed</p>
            </Link>

          </div>

          <section className="projects-section">

            <div className="section-heading">
              <h2>Active Projects</h2>
              <span>3 projects</span>
            </div>

            <div className="project-grid">

              <div className="project-card">

                <div className="project-image">
                  <span className="project-status">
                    IN PROGRESS
                  </span>
                </div>

                <div className="project-info">

                  <p className="project-type">
                    PRODUCT PHOTOGRAPHY
                  </p>

                  <h3>Summer Collection 2026</h3>

                  <p className="project-date">
                    📅 18 September 2026
                  </p>

                  <div className="progress-row">
                    <span>Progress</span>
                    <span>70%</span>
                  </div>

                  <div className="progress-bar">
                    <div className="progress-fill progress-70"></div>
                  </div>

                  <Link
                    to="/projects/1"
                    className="view-project-btn"
                  >
                    View Project →
                  </Link>

                </div>
              </div>

              <div className="project-card">

                <div className="project-image project-image-two">
                  <span className="project-status">
                    SHOOT SCHEDULED
                  </span>
                </div>

                <div className="project-info">

                  <p className="project-type">
                    FASHION CAMPAIGN
                  </p>

                  <h3>Autumn Editorial</h3>

                  <p className="project-date">
                    📅 24 September 2026
                  </p>

                  <div className="progress-row">
                    <span>Progress</span>
                    <span>35%</span>
                  </div>

                  <div className="progress-bar">
                    <div className="progress-fill progress-35"></div>
                  </div>

                  <Link
                    to="/projects/2"
                    className="view-project-btn"
                  >
                    View Project →
                  </Link>

                </div>
              </div>

              <div className="project-card">

                <div className="project-image project-image-three">
                  <span className="project-status">
                    REVIEW
                  </span>
                </div>

                <div className="project-info">

                  <p className="project-type">
                    BRAND CAMPAIGN
                  </p>

                  <h3>Urban Stories</h3>

                  <p className="project-date">
                    📅 Delivery in 5 days
                  </p>

                  <div className="progress-row">
                    <span>Progress</span>
                    <span>90%</span>
                  </div>

                  <div className="progress-bar">
                    <div className="progress-fill progress-90"></div>
                  </div>

                  <Link
                    to="/projects/3"
                    className="view-project-btn"
                  >
                    View Project →
                  </Link>

                </div>
              </div>

            </div>

          </section>

        </div>
      </main>
    </>
  );
}

export default Projects;