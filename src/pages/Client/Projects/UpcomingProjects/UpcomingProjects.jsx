import { Link } from "react-router-dom";
import Navbar from "../../../../components/Navbar/Navbar";
import "./UpcomingProjects.css";

function UpcomingProjects() {
  const projects = [
    {
      id: 4,
      title: "Winter Campaign 2026",
      type: "Fashion Campaign",
      shootDate: "05 Oct 2026",
      location: "Jaipur",
      status: "Scheduled",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="upcoming-projects-page">
        <div className="upcoming-projects-container">

          <Link to="/projects" className="back-projects-link">
            ← Back to Projects
          </Link>

          <div className="upcoming-projects-header">
            <p className="upcoming-projects-label">
              UPCOMING SCHEDULE
            </p>

            <h1>Upcoming Shoots</h1>

            <p className="upcoming-projects-subtitle">
              View your upcoming shoots, dates, locations, and schedules.
            </p>
          </div>

          <div className="upcoming-projects-count">
            <span>UPCOMING SHOOTS</span>
            <strong>{projects.length}</strong>
          </div>

          <div className="upcoming-projects-list">
            {projects.map((project) => (
              <div className="upcoming-project-card" key={project.id}>

                <div className="upcoming-project-image">
                  <span>SHOOT PREVIEW</span>
                </div>

                <div className="upcoming-project-info">

                  <p className="upcoming-project-type">
                    {project.type}
                  </p>

                  <h2>{project.title}</h2>

                  <div className="upcoming-project-details">
                    <div>
                      <span>SHOOT DATE</span>
                      <strong>{project.shootDate}</strong>
                    </div>

                    <div>
                      <span>LOCATION</span>
                      <strong>{project.location}</strong>
                    </div>

                    <div>
                      <span>STATUS</span>
                      <strong>{project.status}</strong>
                    </div>
                  </div>

                  <Link
                    to={`/projects/${project.id}`}
                    className="upcoming-project-view"
                  >
                    View Project →
                  </Link>

                </div>
              </div>
            ))}
          </div>

        </div>
      </main>
    </>
  );
}

export default UpcomingProjects;