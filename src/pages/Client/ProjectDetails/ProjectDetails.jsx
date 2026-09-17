import { Link, useParams } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import "./ProjectDetails.css";

function ProjectDetails() {
  const { id } = useParams();

  const projects = {
    1: {
      title: "Summer Collection 2026",
      description:
        "A complete product photography campaign for the Summer 2026 collection, including studio shoots, creative edits, and final digital deliverables.",
      status: "In Progress",
      shootDate: "18 September 2026",
      delivery: "25 September 2026",
      progress: "70%",
      type: "Product Photography",
      overview:
        "This project covers the complete photography campaign for the Summer 2026 collection. The PhotoStreets team is currently working on photography and post-production.",
      timeline: [
        {
          title: "Project Brief Approved",
          status: "Completed",
        },
        {
          title: "Photography Shoot",
          status: "18 September 2026",
        },
        {
          title: "Editing & Retouching",
          status: "In progress",
        },
        {
          title: "Final Delivery",
          status: "25 September 2026",
        },
      ],
    },

    2: {
      title: "Autumn Editorial",
      description:
        "A fashion editorial campaign focused on creating premium visual content for the Autumn 2026 collection.",
      status: "In Progress",
      shootDate: "24 September 2026",
      delivery: "30 September 2026",
      progress: "35%",
      type: "Fashion Campaign",
      overview:
        "This project focuses on creating premium fashion editorial content for the Autumn 2026 collection, including the scheduled shoot and creative post-production.",
      timeline: [
        {
          title: "Project Brief Approved",
          status: "Completed",
        },
        {
          title: "Photography Shoot",
          status: "24 September 2026",
        },
        {
          title: "Editing & Retouching",
          status: "Upcoming",
        },
        {
          title: "Final Delivery",
          status: "30 September 2026",
        },
      ],
    },

    3: {
      title: "Urban Stories",
      description:
        "A brand campaign capturing the energy, people, and visual identity of the city through creative photography.",
      status: "Final Review",
      shootDate: "Completed",
      delivery: "Delivery in 5 days",
      progress: "90%",
      type: "Brand Campaign",
      overview:
        "This project captures the energy, people, and visual identity of the city through a creative brand photography campaign.",
      timeline: [
        {
          title: "Project Brief Approved",
          status: "Completed",
        },
        {
          title: "Photography Shoot",
          status: "Completed",
        },
        {
          title: "Editing & Retouching",
          status: "Completed",
        },
        {
          title: "Final Review",
          status: "In progress",
        },
        {
          title: "Final Delivery",
          status: "Delivery in 5 days",
        },
      ],
    },
  };

  const project = projects[id] || projects[1];

  return (
    <>
      <Navbar />

      <main className="project-details-page">
        <div className="project-details-container">

          <Link to="/projects" className="back-link">
            ← Back to Projects
          </Link>

          <div className="project-details-header">
            <h1>{project.title}</h1>

            <p className="project-details-description">
              {project.description}
            </p>
          </div>

          <div className="project-meta">

            <div className="meta-card">
              <span>STATUS</span>
              <strong>{project.status}</strong>
            </div>

            <div className="meta-card">
              <span>SHOOT DATE</span>
              <strong>{project.shootDate}</strong>
            </div>

            <div className="meta-card">
              <span>DELIVERY</span>
              <strong>{project.delivery}</strong>
            </div>

            <div className="meta-card">
              <span>PROGRESS</span>
              <strong>{project.progress}</strong>
            </div>

          </div>

          <div className="project-content">

            <div className="details-card">

              <h2>Project Overview</h2>

              <p className="overview-text">
                {project.overview}
              </p>

              <div className="overview-grid">

                <div>
                  <span>PROJECT TYPE</span>
                  <strong>{project.type}</strong>
                </div>

                <div>
                  <span>CLIENT</span>
                  <strong>Rahul</strong>
                </div>

                <div>
                  <span>TEAM</span>
                  <strong>PhotoStreets Creative</strong>
                </div>

                <div>
                  <span>LOCATION</span>
                  <strong>Studio A</strong>
                </div>

              </div>

            </div>

            <div className="details-card">

              <h2>Quick Actions</h2>

              <div className="action-list">

                <Link
                  to="/deliverables"
                  className="action-button primary"
                >
                  View Deliverables
                </Link>

                <Link
                  to="/approvals"
                  className="action-button"
                >
                  Review Approvals
                </Link>

                <Link
                  to="/messages"
                  className="action-button"
                >
                  Message Team
                </Link>

              </div>

            </div>

          </div>

          <div className="details-card timeline-card">

            <h2>Project Timeline</h2>

            {project.timeline.map((item, index) => (
              <div className="timeline-item" key={index}>

                <div className="timeline-dot"></div>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.status}</p>
                </div>

              </div>
            ))}

          </div>

        </div>
      </main>
    </>
  );
}

export default ProjectDetails;