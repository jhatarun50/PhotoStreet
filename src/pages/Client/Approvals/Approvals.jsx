import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import { clientApiFetch } from "../../../services/clientApi";
import "./Approvals.css";


function Approvals() {
  const [approvals, setApprovals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [processingId, setProcessingId] = useState(null);

  const [showChanges, setShowChanges] = useState(null);
  const [changes, setChanges] = useState("");

  // ======================================================
  // GET CLIENT APPROVALS
  // ======================================================

  const fetchApprovals = async () => {
    try {
      setLoading(true);
      setError("");
  
      const data = await clientApiFetch(
        "/client/approvals"
      );
  
      setApprovals(data.approvals || []);
    } catch (error) {
      console.error(
        "Fetch client approvals error:",
        error
      );
  
      setError(
        error.message ||
          "Failed to fetch approvals"
      );
    } finally {
      setLoading(false);
    }
  };

  // ======================================================
  // INITIAL LOAD
  // ======================================================

  useEffect(() => {
    fetchApprovals();
  }, []);

  // ======================================================
  // APPROVE
  // ======================================================

  const handleApprove = async (approvalId) => {
    const confirmed = window.confirm(
      "Are you sure you want to approve this work?"
    );
  
    if (!confirmed) {
      return;
    }
    try {
      setProcessingId(approvalId);
      setError("");

      await clientApiFetch(
        `/client/approvals/${approvalId}/approve`,
        {
          method: "PUT",
          body: JSON.stringify({
            comment: "Approved from client portal.",
          }),
        }
      );

      setApprovals((previousApprovals) =>
        previousApprovals.map((approval) =>
          approval._id === approvalId
            ? {
                ...approval,
                status: "approved",
              }
            : approval
        )
      );
    } catch (error) {
      console.error(
        "Approve approval error:",
        error
      );

      setError(
        error.message ||
          "Failed to approve"
      );
    } finally {
      setProcessingId(null);
    } 
  };
  // ======================================================
  // REQUEST CHANGES
  // ======================================================

  const handleChanges = (approvalId) => {
    setShowChanges(approvalId);
    setChanges("");
    setError("");
  };

  // ======================================================
  // SUBMIT CHANGE REQUEST
  // ======================================================
  const handleSubmitChanges = async (
    event,
    approvalId
  ) => {
    event.preventDefault();
  
    if (!changes.trim()) {
      return;
    }
  
    try {
      setProcessingId(approvalId);
      setError("");
  
      await clientApiFetch(
        `/client/approvals/${approvalId}/changes`,
        {
          method: "PUT",
          body: JSON.stringify({
            comment: changes.trim(),
          }),
        }
      );
  
      setApprovals((previousApprovals) =>
        previousApprovals.map((approval) =>
          approval._id === approvalId
            ? {
                ...approval,
                status: "rejected",
                comment: changes.trim(),
              }
            : approval
        )
      );
  
      setShowChanges(null);
      setChanges("");
    } catch (error) {
      console.error(
        "Request changes error:",
        error
      );
  
      setError(
        error.message ||
          "Failed to submit change request"
      );
    } finally {
      setProcessingId(null);
    }
  };

  // ======================================================
  // CANCEL CHANGE REQUEST
  // ======================================================

  const handleCancelChanges = () => {
    setShowChanges(null);
    setChanges("");
  };

  // ======================================================
  // ONLY PENDING APPROVALS
  // ======================================================

  const pendingApprovals = approvals.filter(
    (approval) =>
      approval.status === "in_review"
  );

  // ======================================================
  // LOADING
  // ======================================================

  if (loading) {
    return (
      <>
        <Navbar />

        <main className="approvals-page">
          <div className="approvals-container">
            <div className="approvals-header">
              <div>
                <h1>Approvals</h1>

                <p className="approvals-subtitle">
                  Review and approve creative work
                  from your projects.
                </p>
              </div>
            </div>

            <div className="no-approvals">
              <div className="no-approvals-icon">
                ...
              </div>

              <h3>Loading approvals</h3>

              <p>
                Please wait while we fetch your
                approval requests.
              </p>
            </div>
          </div>
        </main>
      </>
    );
  }

  // ======================================================
  // MAIN UI
  // ======================================================

  return (
    <>
      <Navbar />

      <main className="approvals-page">
        <div className="approvals-container">

          {/* HEADER */}
          <div className="approvals-header">
            <div>
              <h1>Approvals</h1>

              <p className="approvals-subtitle">
                Review and approve creative work
                from your projects.
              </p>
            </div>
          </div>

          {/* ERROR */}
          {error && (
            <div className="approval-error">
              {error}
            </div>
          )}

          {/* APPROVAL SECTION */}
          <section className="approvals-section">

            <div className="section-heading">
              <h2>Pending Approvals</h2>

              <span>
                {pendingApprovals.length === 0
                  ? "No pending approvals"
                  : `${pendingApprovals.length} ${
                      pendingApprovals.length === 1
                        ? "item"
                        : "items"
                    }`}
              </span>
            </div>

            {/* EMPTY STATE */}
            {pendingApprovals.length === 0 ? (
              <div className="no-approvals">

                <div className="no-approvals-icon">
                  ✓
                </div>

                <h3>All caught up</h3>

                <p>
                  You have no pending approvals
                  right now.
                </p>

              </div>
            ) : (

              /* APPROVAL GRID */
              <div className="approval-grid">

                {pendingApprovals.map(
                  (approval) => {

                    const content =
                      approval.content || {};

                    const isProcessing =
                      processingId ===
                      approval._id;

                    const contentType =
                      content.contentType ||
                      "image";

                    const mediaCount =
                      Array.isArray(content.media)
                        ? content.media.length
                        : 0;

                    return (
                      <div
                        className="approval-card"
                        key={approval._id}
                      >

                        {/* PREVIEW */}
                        <div className="approval-preview">

                          {content.media?.[0] ? (
                            contentType ===
                              "image" ? (
                              <img loading="lazy" decoding="async"
                                src={
                                  content.media[0]
                                }
                                alt={
                                  content.title ||
                                  "Approval preview"
                                }
                                className="approval-preview-image"
                              />
                            ) : (
                              <span>
                                {contentType.toUpperCase()} REVIEW
                              </span>
                            )
                          ) : (
                            <span>
                              {contentType.toUpperCase()} REVIEW
                            </span>
                          )}

                        </div>

                        {/* INFO */}
                        <div className="approval-info">

                          <p className="approval-type">
                            {contentType.replace(
                              "_",
                              " "
                            ).toUpperCase()}
                          </p>

                          <h3>
                            {content.title ||
                              "Untitled Content"}
                          </h3>

                          <p className="approval-project">
                            {content.campaign
                              ?.name ||
                              "Project"}
                          </p>

                          <div className="approval-meta">

                            <span>
                              {mediaCount ||
                                1}{" "}
                              {mediaCount ===
                              1
                                ? "file"
                                : "files"}
                            </span>

                            <span>•</span>

                            <span>
                              Submitted{" "}
                              {approval.submittedAt
                                ? new Date(
                                    approval.submittedAt
                                  ).toLocaleDateString(
                                    "en-IN",
                                    {
                                      day: "2-digit",
                                      month:
                                        "short",
                                      year:
                                        "numeric",
                                    }
                                  )
                                : "Recently"}
                            </span>

                          </div>

                          {/* ACTIONS */}
                          <div className="approval-actions">

                            <Link
                              to={`/approval-review/${approval._id}`}
                              className="view-btn"
                            >
                              View & Review
                            </Link>

                            <button
                              className="approve-btn"
                              disabled={
                                isProcessing
                              }
                              onClick={() =>
                                handleApprove(
                                  approval._id
                                )
                              }
                            >
                              {isProcessing
                                ? "Processing..."
                                : "✓ Approve"}
                            </button>

                            <button
                              className="rework-btn"
                              disabled={
                                isProcessing
                              }
                              onClick={() =>
                                handleChanges(
                                  approval._id
                                )
                              }
                            >
                              Request Changes
                            </button>

                          </div>

                          {/* CHANGE REQUEST FORM */}
                          {showChanges ===
                            approval._id && (
                            <form
                              className="changes-form"
                              onSubmit={(event) =>
                                handleSubmitChanges(
                                  event,
                                  approval._id
                                )
                              }
                            >

                              <label>
                                What changes would
                                you like?
                              </label>

                              <textarea
                                value={changes}
                                onChange={(event) =>
                                  setChanges(
                                    event.target
                                      .value
                                  )
                                }
                                placeholder="Describe the changes..."
                                rows="4"
                                autoFocus
                                disabled={
                                  isProcessing
                                }
                              />

                              <div className="changes-actions">

                                <button
                                  type="submit"
                                  className="submit-changes-btn"
                                  disabled={
                                    !changes.trim() ||
                                    isProcessing
                                  }
                                >
                                  {isProcessing
                                    ? "Submitting..."
                                    : "Submit Changes"}
                                </button>

                                <button
                                  type="button"
                                  className="rework-btn"
                                  onClick={
                                    handleCancelChanges
                                  }
                                  disabled={
                                    isProcessing
                                  }
                                >
                                  Cancel
                                </button>

                              </div>

                            </form>
                          )}

                        </div>
                      </div>
                    );
                  }
                )}

              </div>
            )}

          </section>
        </div>
      </main>
    </>
  );
}

export default Approvals;