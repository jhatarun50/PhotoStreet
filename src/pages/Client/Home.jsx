import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import { clientApiFetch } from "../../services/clientApi";
import "./Home.css";

const getArray = (response, key) => {
  const value = response?.[key];

  return Array.isArray(value) ? value : [];
};

const normalizeStatus = (status) =>
  String(status || "").trim().toLowerCase();

function Home() {
  const [dashboard, setDashboard] = useState({
    projects: [],
    approvals: [],
    deliverables: [],
    invoices: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadDashboard = async () => {
      setLoading(true);
      setError("");

      try {
        const results = await Promise.allSettled([
          clientApiFetch("/client/projects"),
          clientApiFetch("/client/approvals"),
          clientApiFetch("/client/deliverables"),
          clientApiFetch("/client/invoices"),
        ]);

        if (cancelled) return;

        const [projectsResult, approvalsResult, deliverablesResult, invoicesResult] =
          results;

        const failedSections = [];

        const projects =
          projectsResult.status === "fulfilled"
            ? getArray(projectsResult.value, "projects")
            : [];

        if (projectsResult.status === "rejected") {
          failedSections.push("projects");
        }

        const approvals =
          approvalsResult.status === "fulfilled"
            ? getArray(approvalsResult.value, "approvals")
            : [];

        if (approvalsResult.status === "rejected") {
          failedSections.push("approvals");
        }

        const deliverables =
          deliverablesResult.status === "fulfilled"
            ? getArray(deliverablesResult.value, "deliverables")
            : [];

        if (deliverablesResult.status === "rejected") {
          failedSections.push("deliverables");
        }

        const invoices =
          invoicesResult.status === "fulfilled"
            ? getArray(invoicesResult.value, "data")
            : [];

        if (invoicesResult.status === "rejected") {
          failedSections.push("invoices");
        }

        setDashboard({
          projects,
          approvals,
          deliverables,
          invoices,
        });

        if (failedSections.length > 0) {
          setError(
            `Could not load: ${failedSections.join(", ")}. Other available sections are shown.`
          );
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Failed to load dashboard.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadDashboard();

    return () => {
      cancelled = true;
    };
  }, []);

  const activeProjects = dashboard.projects.filter((project) =>
    ["planning", "in_progress", "review", "client_approval", "delivery"].includes(
      normalizeStatus(project.status)
    )
  );

  const pendingApprovals = dashboard.approvals.filter((approval) =>
    ["pending", "submitted", "in_review", "awaiting_approval"].includes(
      normalizeStatus(approval.status)
    )
  );

const pendingInvoices = dashboard.invoices.filter((invoice) =>
  ["pending", "unpaid", "overdue", "partial", "partially_paid"].includes(
    normalizeStatus(invoice.paymentStatus || invoice.status)
  )
);

  const nextApproval = pendingApprovals[0];

  const nextDelivery = activeProjects
    .filter((project) => project.expectedDeliveryDate)
    .sort(
      (a, b) =>
        new Date(a.expectedDeliveryDate) -
        new Date(b.expectedDeliveryDate)
    )[0];

  return (
    <>
      <Navbar />

      <main className="home-page">
        <div className="home-container">
          <div className="home-header">
            <h1>
              From vision to final frame, your entire creative journey lives
              here.
            </h1>
          </div>

          {error && (
            <div className="home-error" role="alert">
              {error}
            </div>
          )}

          {loading && (
            <p className="home-loading" role="status">
              Loading your dashboard...
            </p>
          )}

          <div className="home-cards">
            <Link to="/projects" className="home-card">
              <span>PROJECTS</span>
              <strong>
                {loading ? "—" : activeProjects.length}
              </strong>
              <p>Active projects</p>
            </Link>

            <Link to="/approvals" className="home-card">
              <span>APPROVALS</span>
              <strong>
                {loading ? "—" : pendingApprovals.length}
              </strong>
              <p>Waiting for your review</p>
            </Link>

            <Link to="/deliverables" className="home-card">
              <span>DELIVERABLES</span>
              <strong>
                {loading ? "—" : dashboard.deliverables.length}
              </strong>
              <p>Files available</p>
            </Link>

            <Link to="/invoices" className="home-card">
              <span>INVOICES</span>
              <strong>
                {loading ? "—" : pendingInvoices.length}
              </strong>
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
              {!loading && !nextApproval && !nextDelivery && (
                <div className="next-item">
                  <div>
                    <h3>You're all caught up!</h3>
                    <p>
                      No pending approvals or upcoming project deliveries
                      were found.
                    </p>
                  </div>
                </div>
              )}

              {!loading && nextApproval && (
                <div className="next-item">
                  <div>
                    <span className="next-label">APPROVAL</span>

                    <h3>
                      {nextApproval.title ||
                        nextApproval.name ||
                        nextApproval.deliverableName ||
                        "Deliverable awaiting review"}
                    </h3>

                    <p>
                      {nextApproval.project?.name ||
                        nextApproval.projectName ||
                        "An item may need your review."}
                    </p>
                  </div>

                  <Link to="/approvals" className="next-action">
                    REVIEW →
                  </Link>
                </div>
              )}

              {!loading && nextDelivery && (
                <div className="next-item">
                  <div>
                    <span className="next-label">DELIVERY</span>

                    <h3>{nextDelivery.name || "Upcoming delivery"}</h3>

                    <p>
                      Expected delivery:{" "}
                      {new Date(
                        nextDelivery.expectedDeliveryDate
                      ).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  <Link
                    to={`/projects/${nextDelivery.id || nextDelivery._id}`}
                    className="next-action"
                  >
                    VIEW →
                  </Link>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

export default Home;