import { Link } from "react-router-dom";
import Navbar from "../../../../components/Navbar/Navbar";
import "./ActiveProjects.css";

function ActiveProjects() {
  const projects = [
    {
      id: 1,
      title: "Summer Collection 2026",
      type: "Product Photography",
      date: "18 Sep 2026",
      progress: 70,
      status: "In Progress",
    },
    {
      id: 2,
      title: "Autumn Editorial",
      type: "Fashion Campaign",
      date: "24 Sep 2026",
      progress: 35,
      status: "In Progress",
    },
    {
      id: 3,
      title: "Urban Stories",
      type: "Brand Campaign",
      date: "Delivery in 5 days",
      progress: 90,
      status: "Final Review",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="active-projects-page">
        <div className="active-projects-container">

          <Link to="/projects" className="back-projects-link">
            ← Back to Projects
          </Link>

          <div className="active-projects-header">
            <p className="active-projects-label">
              PROJECT STATUS
            </p>

            <h1>Active Projects</h1>

            <p className="active-projects-subtitle">
              Track all your projects currently in progress.
            </p>
          </div>

          <div className="active-projects-count">
            <span>ACTIVE PROJECTS</span>
            <strong>{projects.length}</strong>
          </div>

          <div className="active-projects-grid">
            {projects.map((project) => (
              <div className="active-project-card" key={project.id}>

                <div className="active-project-image">
                  <span>PROJECT PREVIEW</span>
                </div>

                <div className="active-project-info">

                  <p className="active-project-type">
                    {project.type}
                  </p>

                  <h2>{project.title}</h2>

                  <div className="active-project-meta">
                    <span>{project.date}</span>
                    <span>{project.status}</span>
                  </div>

                  <div className="active-project-progress">

                    <div className="progress-top">
                      <span>Progress</span>
                      <strong>{project.progress}%</strong>
                    </div>

                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>

                  </div>

                  <Link
                    to={`/projects/${project.id}`}
                    className="active-project-view"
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

export default ActiveProjects;