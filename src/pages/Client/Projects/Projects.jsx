import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import { clientApiFetch } from "../../../services/clientApi";
import "./Projects.css";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProjects = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await clientApiFetch("/client/projects");

        setProjects(data.projects || []);
      } catch (err) {
        console.error("Client projects error:", err);

        setError(
          err.message || "Failed to load projects"
        );
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  const activeProjects = projects.filter(
    (project) =>
      ["created", "in_progress", "review", "shoot_scheduled"].includes(
        project.status
      )
  );

  const upcomingProjects = projects.filter(
    (project) =>
      project.status === "upcoming"
  );

  const completedProjects = projects.filter(
    (project) =>
      project.status === "completed"
  );

  return (
    <>
      <Navbar />

      <main className="projects-page">
        <div className="projects-container">

          {/* HEADER */}

          <div className="projects-header">
            <div>
              <p className="projects-label">
                CLIENT PORTAL
              </p>

              <h1>Your Projects</h1>

              <p className="projects-subtitle">
                Track your e-commerce projects, creative work,
                production progress, and final deliveries in one place.
              </p>
            </div>
          </div>

          {/* ERROR */}

          {error && (
            <div className="projects-error">
              {error}
            </div>
          )}

          {/* STATS */}

          <div className="project-stats">

            <div className="project-stat">
              <span>ACTIVE</span>

              <strong>
                {loading ? "..." : activeProjects.length}
              </strong>

              <p>
                Projects in progress
              </p>
            </div>

            <div className="project-stat">
              <span>UPCOMING</span>

              <strong>
                {loading ? "..." : upcomingProjects.length}
              </strong>

              <p>
                Upcoming projects
              </p>
            </div>

            <div className="project-stat">
              <span>COMPLETED</span>

              <strong>
                {loading ? "..." : completedProjects.length}
              </strong>

              <p>
                Projects completed
              </p>
            </div>

          </div>

          {/* PROJECT LIST */}

          <section className="projects-section">

            <div className="section-heading">
              <h2>All Projects</h2>

              <span>
                {loading
                  ? "Loading..."
                  : `${projects.length} ${
                      projects.length === 1
                        ? "project"
                        : "projects"
                    }`}
              </span>
            </div>

            {/* LOADING */}

            {loading && (
              <div className="projects-empty">
                <p>
                  Loading your projects...
                </p>
              </div>
            )}

            {/* EMPTY */}

            {!loading && !error && projects.length === 0 && (
              <div className="projects-empty">
                <h3>No projects yet</h3>

                <p>
                  Your projects will appear here once
                  they are created by the PhotoStreets team.
                </p>
              </div>
            )}

            {/* PROJECT GRID */}

            {!loading && projects.length > 0 && (
              <div className="project-grid">

                {projects.map((project) => (

                  <div
                    key={project._id}
                    className="project-card"
                  >

                    {/* IMAGE / COVER */}

                    <div className="project-image">

                      <span className="project-status">
                        {project.status
                          ?.replaceAll("_", " ")
                          .toUpperCase()}
                      </span>

                    </div>

                    {/* PROJECT INFO */}

                    <div className="project-info">

                      <p className="project-type">
                        {project.projectType
                          ?.replaceAll("_", " ")
                          .toUpperCase() ||
                          "E-COMMERCE PROJECT"}
                      </p>

                      <h3>
                        {project.name ||
                          project.title ||
                          `Project ${project._id}`}
                      </h3>

                      <p className="project-date">
                        📅{" "}
                        {project.createdAt
                          ? new Date(
                              project.createdAt
                            ).toLocaleDateString(
                              "en-IN",
                              {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                              }
                            )
                          : "Date not available"}
                      </p>

                      <Link
                        to={`/projects/${project._id}`}
                        className="view-project-btn"
                      >
                        View Project →
                      </Link>

                    </div>

                  </div>

                ))}

              </div>
            )}

          </section>

        </div>
      </main>
    </>
  );
}

export default Projects;