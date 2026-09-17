import { Link } from "react-router-dom";
import Navbar from "../../../../components/Navbar/Navbar";
import "./CompletedProjects.css";

function CompletedProjects() {
  const projects = [
    {
      id: 5,
      title: "Royal Heritage Campaign",
      type: "Brand Photography",
      completedDate: "12 Aug 2026",
      deliverables: "24 files",
      status: "Completed",
    },
    {
      id: 6,
      title: "Summer Lifestyle Shoot",
      type: "Lifestyle Photography",
      completedDate: "28 Jul 2026",
      deliverables: "18 files",
      status: "Completed",
    },
    {
      id: 7,
      title: "City Lights Campaign",
      type: "Commercial Campaign",
      completedDate: "15 Jun 2026",
      deliverables: "32 files",
      status: "Completed",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="completed-projects-page">
        <div className="completed-projects-container">

          <Link to="/projects" className="back-projects-link">
            ← Back to Projects
          </Link>

          <div className="completed-projects-header">
            <p className="completed-projects-label">
              PROJECT HISTORY
            </p>

            <h1>Completed Projects</h1>

            <p className="completed-projects-subtitle">
              Explore your finished projects and delivered creative work.
            </p>
          </div>

          <div className="completed-projects-count">
            <span>COMPLETED PROJECTS</span>
            <strong>8</strong>
          </div>

          <div className="completed-projects-grid">
            {projects.map((project) => (
              <div
                className="completed-project-card"
                key={project.id}
              >
                <div className="completed-project-image">
                  <span>PROJECT ARCHIVE</span>
                </div>

                <div className="completed-project-info">

                  <p className="completed-project-type">
                    {project.type}
                  </p>

                  <h2>{project.title}</h2>

                  <div className="completed-project-meta">
                    <div>
                      <span>COMPLETED</span>
                      <strong>{project.completedDate}</strong>
                    </div>

                    <div>
                      <span>DELIVERABLES</span>
                      <strong>{project.deliverables}</strong>
                    </div>
                  </div>

                  <div className="completed-status">
                    ✓ {project.status}
                  </div>

                  <Link
                    to={`/projects/${project.id}`}
                    className="completed-project-view"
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

export default CompletedProjects;