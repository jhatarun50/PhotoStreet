import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./ProjectDetails.css";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:5000/api";

function ProjectDetails() {
  const { id } = useParams();

  // =====================================================
  // STATE
  // =====================================================

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =====================================================
  // FETCH PROJECT
  // =====================================================

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true);
        setError("");

        // =================================================
        // CLIENT JWT TOKEN
        // =================================================

        const token =
          localStorage.getItem("clientToken");

        console.log("Project ID:", id);
        console.log(
          "Client token exists:",
          !!token
        );

        if (!token) {
          throw new Error(
            "Authentication token required. Please login again."
          );
        }

        // =================================================
        // FETCH PROJECT
        // =================================================

        const response = await fetch(
          `${API_BASE_URL}/client/projects/${id}`,
          {
            method: "GET",

            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        console.log(
          "Project API response:",
          data
        );

        // =================================================
        // API ERROR
        // =================================================

        if (!response.ok || !data.success) {
          throw new Error(
            data.message ||
              "Unable to load project"
          );
        }

        // =================================================
        // SAVE PROJECT
        // =================================================

        setProject(data.project);
      } catch (error) {
        console.error(
          "Project details error:",
          error
        );

        setError(
          error.message ||
            "Unable to load project."
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProject();
    }
  }, [id]);

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="project-details-page">
        <div className="project-details-loading">
          <div className="loading-spinner"></div>

          <p>
            Loading project...
          </p>
        </div>
      </div>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error) {
    return (
      <div className="project-details-page">
        <div className="project-details-error">

          <h2>
            Unable to load project
          </h2>

          <p>
            {error}
          </p>

          <Link
            to="/projects"
            className="back-link"
          >
            ← Back to Projects
          </Link>

        </div>
      </div>
    );
  }

  // =====================================================
  // PROJECT NOT FOUND
  // =====================================================

  if (!project) {
    return (
      <div className="project-details-page">
        <div className="project-details-error">

          <h2>
            Project not found
          </h2>

          <Link
            to="/projects"
            className="back-link"
          >
            ← Back to Projects
          </Link>

        </div>
      </div>
    );
  }

  // =====================================================
  // PROJECT DATA
  // =====================================================

  const progress =
    project.progress || {};

  const progressPercentage = Math.min(
    Math.max(
      Number(progress.percentage) || 0,
      0
    ),
    100
  );

  const services =
    Array.isArray(project.services)
      ? project.services
      : [];

  // =====================================================
  // MILESTONES
  // =====================================================

  const milestones =
    Array.isArray(project.milestones)
      ? [...project.milestones].sort(
          (a, b) =>
            (a.order || 0) -
            (b.order || 0)
        )
      : [];

  // =====================================================
  // DATE FORMATTER
  // =====================================================

  const formatDate = (date) => {
    if (!date) {
      return "Not available";
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not available";
    }

    return parsedDate.toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    );
  };

  // =====================================================
  // STATUS FORMATTER
  // =====================================================

  const formatStatus = (status) => {
    if (!status) {
      return "Not available";
    }

    const statusMap = {
      created: "Created",
      planning: "Planning",
      in_progress: "In Progress",
      review: "Review",
      client_approval: "Client Approval",
      delivery: "Delivery",
      completed: "Completed",
      on_hold: "On Hold",
      cancelled: "Cancelled",
      pending: "Pending",
      upcoming: "Upcoming",
      shoot_scheduled: "Shoot Scheduled",
    };

    if (statusMap[status]) {
      return statusMap[status];
    }

    return status
      .replace(/_/g, " ")
      .replace(/\b\w/g, (char) =>
        char.toUpperCase()
      );
  };

  // =====================================================
  // PROJECT TYPE FORMATTER
  // =====================================================

  const formatProjectType = (type) => {
    if (!type) {
      return "Not available";
    }

    return type
      .replace(/_/g, " ")
      .replace(/\b\w/g, (char) =>
        char.toUpperCase()
      );
  };

  // =====================================================
  // MILESTONE STATUS CLASS
  // =====================================================

  const getMilestoneStatusClass = (
    status
  ) => {
    switch (status) {
      case "completed":
        return "milestone-status-completed";

      case "in_progress":
        return "milestone-status-progress";

      case "cancelled":
        return "milestone-status-cancelled";

      case "on_hold":
        return "milestone-status-hold";

      case "pending":
      default:
        return "milestone-status-pending";
    }
  };

  // =====================================================
  // MILESTONE ICON
  // =====================================================

  const getMilestoneIcon = (status) => {
    switch (status) {
      case "completed":
        return "✓";

      case "in_progress":
        return "→";

      case "cancelled":
        return "×";

      case "on_hold":
        return "Ⅱ";

      default:
        return "○";
    }
  };

  // =====================================================
  // INFO CARD
  // =====================================================

  const InfoCard = ({
    label,
    value,
  }) => {
    return (
      <div className="information-card">

        <span>
          {label}
        </span>

        <strong>
          {value}
        </strong>

      </div>
    );
  };

  // =====================================================
  // PROGRESS STAT
  // =====================================================

  const ProgressStat = ({
    label,
    value,
  }) => {
    return (
      <div className="task-stat">

        <span>
          {label}
        </span>

        <strong>
          {value ?? 0}
        </strong>

      </div>
    );
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div className="project-details-page">

      <div className="project-details-container">

        {/* =================================================
            BACK
        ================================================= */}

        <Link
          to="/projects"
          className="back-link"
        >
          ← Back to Projects
        </Link>

        {/* =================================================
            PROJECT HEADER
        ================================================= */}

        <header className="project-header">

          <p className="project-header-label">
            PROJECT
          </p>

          <h1>
            {project.name ||
              "Untitled Project"}
          </h1>

          <p className="project-number">
            {project.projectNumber ||
              "Project number unavailable"}
          </p>

          <div className="project-header-meta">

            <span>
              <strong>
                STATUS
              </strong>

              {formatStatus(
                project.status
              )}
            </span>

            <span>
              <strong>
                TYPE
              </strong>

              {formatProjectType(
                project.projectType
              )}
            </span>

            <span>
              <strong>
                PRIORITY
              </strong>

              {formatStatus(
                project.priority
              )}
            </span>

          </div>

        </header>

        {/* =================================================
            SUMMARY CARDS
        ================================================= */}

        <section className="project-summary-grid">

          <div className="summary-card">

            <span>
              PRODUCTS
            </span>

            <strong>
              {project.productCount ?? 0}
            </strong>

          </div>

          <div className="summary-card">

            <span>
              COMPLETED PRODUCTS
            </span>

            <strong>
              {project.completedProductCount ??
                0}
            </strong>

          </div>

          <div className="summary-card">

            <span>
              PROJECT PROGRESS
            </span>

            <strong>
              {progressPercentage}%
            </strong>

          </div>

          <div className="summary-card">

            <span>
              MILESTONES
            </span>

            <strong>
              {milestones.length}
            </strong>

          </div>

        </section>

        {/* =================================================
            PROJECT PROGRESS
        ================================================= */}

        <section className="project-section progress-section">

          <div className="section-label">
            PROGRESS
          </div>

          <div className="progress-header">

            <h2>
              Project Progress
            </h2>

            <strong>
              {progressPercentage}%
            </strong>

          </div>

          <div className="progress-bar">

            <div
              className="progress-fill"
              style={{
                width: `${progressPercentage}%`,
              }}
            />

          </div>

          <div className="task-stats">

            <ProgressStat
              label="TOTAL TASKS"
              value={
                progress.totalTasks
              }
            />

            <ProgressStat
              label="COMPLETED"
              value={
                progress.completedTasks
              }
            />

            <ProgressStat
              label="IN PROGRESS"
              value={
                progress.inProgressTasks
              }
            />

            <ProgressStat
              label="TODO"
              value={
                progress.todoTasks
              }
            />

            <ProgressStat
              label="BLOCKED"
              value={
                progress.blockedTasks
              }
            />

            <ProgressStat
              label="CANCELLED"
              value={
                progress.cancelledTasks
              }
            />

          </div>

        </section>

        {/* =================================================
            MILESTONES
        ================================================= */}

        <section className="project-section">

          <div className="section-label">
            PRODUCTION
          </div>

          <h2>
            Project Milestones
          </h2>

          {milestones.length === 0 ? (

            <div className="description-box">

              <p className="muted-text">
                No milestones have been
                added to this project yet.
              </p>

            </div>

          ) : (

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >

              {milestones.map(
                (milestone, index) => (

                  <div
                    key={
                      milestone._id ||
                      `${milestone.order}-${index}`
                    }
                    style={{
                      position: "relative",
                      display: "grid",
                      gridTemplateColumns:
                        "54px 1fr",
                      gap: "20px",
                      padding: "26px",
                      border:
                        "1px solid #292929",
                      borderRadius: "20px",
                      background:
                        "#0c0c0c",
                    }}
                  >

                    {/* MILESTONE NUMBER */}

                    <div
                      style={{
                        width: "48px",
                        height: "48px",
                        borderRadius:
                          "50%",
                        display: "flex",
                        alignItems:
                          "center",
                        justifyContent:
                          "center",
                        background:
                          milestone.status ===
                          "completed"
                            ? "#ffc400"
                            : "#202020",
                        color:
                          milestone.status ===
                          "completed"
                            ? "#050505"
                            : "#ffffff",
                        fontWeight: 800,
                        fontSize: "18px",
                        flexShrink: 0,
                      }}
                    >
                      {milestone.order ||
                        index + 1}
                    </div>

                    {/* MILESTONE CONTENT */}

                    <div>

                      {/* TOP ROW */}

                      <div
                        style={{
                          display: "flex",
                          justifyContent:
                            "space-between",
                          alignItems:
                            "flex-start",
                          gap: "16px",
                          flexWrap: "wrap",
                        }}
                      >

                        <div>

                          <h3
                            style={{
                              margin:
                                "0 0 8px",
                              fontSize:
                                "23px",
                              color:
                                "#ffffff",
                            }}
                          >
                            {
                              milestone.name
                            }
                          </h3>

                          <p
                            style={{
                              margin: 0,
                              color:
                                "#858585",
                              fontSize:
                                "14px",
                            }}
                          >
                            Milestone #
                            {milestone.order ||
                              index + 1}
                          </p>

                        </div>

                        {/* STATUS */}

                        <span
                          className={`milestone-status ${getMilestoneStatusClass(
                            milestone.status
                          )}`}
                          style={{
                            display:
                              "inline-flex",
                            alignItems:
                              "center",
                            gap: "7px",
                            padding:
                              "9px 14px",
                            borderRadius:
                              "30px",
                            fontSize:
                              "13px",
                            fontWeight: 700,
                            whiteSpace:
                              "nowrap",
                          }}
                        >

                          <span>
                            {getMilestoneIcon(
                              milestone.status
                            )}
                          </span>

                          {
                            formatStatus(
                              milestone.status
                            )
                          }

                        </span>

                      </div>

                      {/* DESCRIPTION */}

                      {milestone.description && (

                        <p
                          style={{
                            margin:
                              "18px 0 0",
                            color:
                              "#c5c5c5",
                            lineHeight:
                              1.7,
                            fontSize:
                              "15px",
                          }}
                        >
                          {
                            milestone.description
                          }
                        </p>

                      )}

                      {/* META */}

                      <div
                        style={{
                          display:
                            "grid",
                          gridTemplateColumns:
                            "repeat(2, minmax(0, 1fr))",
                          gap: "14px",
                          marginTop:
                            "22px",
                        }}
                      >

                        {/* DUE DATE */}

                        <div
                          style={{
                            padding:
                              "14px 16px",
                            border:
                              "1px solid #292929",
                            borderRadius:
                              "14px",
                            background:
                              "#111111",
                          }}
                        >

                          <span
                            style={{
                              display:
                                "block",
                              color:
                                "#777777",
                              fontSize:
                                "11px",
                              fontWeight:
                                700,
                              letterSpacing:
                                "2px",
                              marginBottom:
                                "7px",
                            }}
                          >
                            DUE DATE
                          </span>

                          <strong
                            style={{
                              color:
                                "#eeeeee",
                              fontSize:
                                "14px",
                            }}
                          >
                            {formatDate(
                              milestone.dueDate
                            )}
                          </strong>

                        </div>

                        {/* COMPLETED DATE */}

                        <div
                          style={{
                            padding:
                              "14px 16px",
                            border:
                              "1px solid #292929",
                            borderRadius:
                              "14px",
                            background:
                              "#111111",
                          }}
                        >

                          <span
                            style={{
                              display:
                                "block",
                              color:
                                "#777777",
                              fontSize:
                                "11px",
                              fontWeight:
                                700,
                              letterSpacing:
                                "2px",
                              marginBottom:
                                "7px",
                            }}
                          >
                            COMPLETED ON
                          </span>

                          <strong
                            style={{
                              color:
                                "#eeeeee",
                              fontSize:
                                "14px",
                            }}
                          >
                            {formatDate(
                              milestone.completedAt
                            )}
                          </strong>

                        </div>

                      </div>

                      {/* NOTES */}

                      {milestone.notes && (

                        <div
                          style={{
                            marginTop:
                              "16px",
                            padding:
                              "15px 16px",
                            borderLeft:
                              "3px solid #ffc400",
                            background:
                              "#151515",
                            borderRadius:
                              "0 12px 12px 0",
                          }}
                        >

                          <span
                            style={{
                              display:
                                "block",
                              color:
                                "#777777",
                              fontSize:
                                "11px",
                              fontWeight:
                                700,
                              letterSpacing:
                                "2px",
                              marginBottom:
                                "6px",
                            }}
                          >
                            NOTES
                          </span>

                          <p
                            style={{
                              margin: 0,
                              color:
                                "#c5c5c5",
                              fontSize:
                                "14px",
                              lineHeight:
                                1.6,
                            }}
                          >
                            {
                              milestone.notes
                            }
                          </p>

                        </div>

                      )}

                    </div>

                  </div>

                )
              )}

            </div>

          )}

        </section>

        {/* =================================================
            PROJECT INFORMATION
        ================================================= */}

        <section className="project-section">

          <div className="section-label">
            DETAILS
          </div>

          <h2>
            Project Information
          </h2>

          <div className="information-grid">

            <InfoCard
              label="PROJECT NUMBER"
              value={
                project.projectNumber ||
                "Not available"
              }
            />

            <InfoCard
              label="PROJECT TYPE"
              value={formatProjectType(
                project.projectType
              )}
            />

            <InfoCard
              label="PRIORITY"
              value={formatStatus(
                project.priority
              )}
            />

            <InfoCard
              label="CREATED ON"
              value={formatDate(
                project.createdAt
              )}
            />

            <InfoCard
              label="START DATE"
              value={formatDate(
                project.startDate
              )}
            />

            <InfoCard
              label="EXPECTED DELIVERY"
              value={formatDate(
                project.expectedDeliveryDate
              )}
            />

            <InfoCard
              label="ACTUAL DELIVERY"
              value={formatDate(
                project.actualDeliveryDate
              )}
            />

            <InfoCard
              label="BUDGET"
              value={
                project.budget !== null &&
                project.budget !== undefined
                  ? `₹${project.budget}`
                  : "Not available"
              }
            />

          </div>

        </section>

        {/* =================================================
            PROJECT TIMELINE
        ================================================= */}

        <section className="project-section">

          <div className="section-label">
            TIMELINE
          </div>

          <h2>
            Project Timeline
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(3, 1fr)",
              gap: "20px",
            }}
          >

            <InfoCard
              label="PROJECT CREATED"
              value={formatDate(
                project.createdAt
              )}
            />

            <InfoCard
              label="PROJECT STARTED"
              value={
                project.startDate
                  ? formatDate(
                      project.startDate
                    )
                  : "Not started"
              }
            />

            <InfoCard
              label="EXPECTED DELIVERY"
              value={formatDate(
                project.expectedDeliveryDate
              )}
            />

          </div>

        </section>

        {/* =================================================
            INCLUDED SERVICES
        ================================================= */}

        <section className="project-section">

          <div className="section-label">
            SERVICES
          </div>

          <h2>
            Included Services
          </h2>

          {services.length > 0 ? (

            <div className="services-list">

              {services.map(
                (service, index) => (

                  <span
                    key={`${service}-${index}`}
                    className="service-tag"
                  >
                    {formatProjectType(
                      service
                    )}
                  </span>

                )
              )}

            </div>

          ) : (

            <div className="description-box">

              <p className="muted-text">
                No services have been
                added to this project.
              </p>

            </div>

          )}

        </section>

        {/* =================================================
            DESCRIPTION
        ================================================= */}

        <section className="project-section">

          <div className="section-label">
            DESCRIPTION
          </div>

          <h2>
            About This Project
          </h2>

          <div className="description-box">

            {project.description &&
            project.description.trim() ? (

              <p>
                {project.description}
              </p>

            ) : (

              <p className="muted-text">
                No project description has
                been added yet.
              </p>

            )}

          </div>

        </section>

        {/* =================================================
            NOTES
        ================================================= */}

        <section className="project-section">

          <div className="section-label">
            NOTES
          </div>

          <h2>
            Project Notes
          </h2>

          <div className="description-box">

            {project.notes &&
            project.notes.trim() ? (

              <p>
                {project.notes}
              </p>

            ) : (

              <p className="muted-text">
                No project notes available.
              </p>

            )}

          </div>

        </section>

      </div>

      {/* =================================================
          RESPONSIVE MILESTONE / TIMELINE OVERRIDES
      ================================================= */}

      <style>
        {`
          .milestone-status-completed {
            background: rgba(255, 196, 0, 0.12);
            color: #ffc400;
            border: 1px solid rgba(255, 196, 0, 0.25);
          }

          .milestone-status-progress {
            background: rgba(80, 160, 255, 0.12);
            color: #75b7ff;
            border: 1px solid rgba(80, 160, 255, 0.25);
          }

          .milestone-status-cancelled {
            background: rgba(255, 80, 80, 0.10);
            color: #ff7777;
            border: 1px solid rgba(255, 80, 80, 0.25);
          }

          .milestone-status-hold {
            background: rgba(255, 170, 0, 0.10);
            color: #ffbd4a;
            border: 1px solid rgba(255, 170, 0, 0.25);
          }

          .milestone-status-pending {
            background: rgba(255, 255, 255, 0.06);
            color: #bdbdbd;
            border: 1px solid #333333;
          }

          @media (max-width: 700px) {
            .project-details-container {
              width: calc(100% - 28px);
            }

            .project-section {
              padding: 28px 20px;
            }

            .progress-section {
              padding: 28px 20px;
            }

            .project-section > div[style*="grid-template-columns: repeat(3"] {
              grid-template-columns: 1fr !important;
            }

            .project-section > div[style*="grid-template-columns: repeat(2"] {
              grid-template-columns: 1fr !important;
            }
          }
        `}
      </style>

    </div>
  );
}

export default ProjectDetails;