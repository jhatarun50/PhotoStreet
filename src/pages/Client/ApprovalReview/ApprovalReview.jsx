import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "./ApprovalReview.css";

const API_BASE_URL = "http://localhost:5000";

function ApprovalReview() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [approval, setApproval] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  
  const [approved, setApproved] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // ======================================================
  // GET APPROVAL
  // ======================================================

  useEffect(() => {
    const fetchApproval = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("clientToken");

        if (!token) {
          setError("Client authentication token not found");
          return;
        }

        const response = await fetch(
          `${API_BASE_URL}/api/client/approvals/${id}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        const data = await response.json();

        console.log("APPROVAL DETAIL:", data);

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "Failed to load approval"
          );
        }

        setApproval(data.approval);

        if (data.approval.status === "approved") {
          setApproved(true);
        }
      } catch (err) {
        console.error("Approval fetch error:", err);
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchApproval();
    }
  }, [id]);

  // ======================================================
  // APPROVE
  // ======================================================

  const handleApprove = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to approve this work?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const token = localStorage.getItem("clientToken");

      if (!token) {
        setError("Client authentication token not found");
        return;
      }

      const response = await fetch(
        `${API_BASE_URL}/api/client/approvals/${id}/approve`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            comment: "Approved from client portal.",
          }),
        }
      );

      const data = await response.json();

      console.log("APPROVE RESPONSE:", data);

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to approve content"
        );
      }

      setApproved(true);
      setShowFeedback(false);

      // Give backend a moment, then return
      setTimeout(() => {
        navigate("/approvals");
      }, 1000);
    } catch (err) {
      console.error("Approve error:", err);
      setError(err.message || "Failed to approve content");
    } finally {
      setSubmitting(false);
    }
  };

  // ======================================================
  // REQUEST CHANGES
  // ======================================================

  const handleSubmitFeedback = async (event) => {
    event.preventDefault();

    if (!feedback.trim()) {
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const token = localStorage.getItem("clientToken");

      if (!token) {
        setError("Client authentication token not found");
        return;
      }

      const response = await fetch(
        `${API_BASE_URL}/api/client/approvals/${id}/request-changes`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            comment: feedback.trim(),
          }),
        }
      );

      const data = await response.json();

      console.log("REQUEST CHANGES RESPONSE:", data);

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to submit change request"
        );
      }

      setShowFeedback(false);
      setFeedback("");

      // Return to approvals after successful request
      setTimeout(() => {
        navigate("/approvals");
      }, 1000);
    } catch (err) {
      console.error("Request changes error:", err);
      setError(
        err.message || "Failed to submit change request"
      );
    } finally {
      setSubmitting(false);
    }
  };

  // ======================================================
  // LOADING
  // ======================================================

  if (loading) {
    return (
      <main className="approval-review-page">
        <div className="approval-review-container">
          <p>Loading approval...</p>
        </div>
      </main>
    );
  }

  // ======================================================
  // ERROR
  // ======================================================

  if (error && !approval) {
    return (
      <main className="approval-review-page">
        <div className="approval-review-container">
          <Link
            to="/approvals"
            className="review-back-link"
          >
            ← Back to Approvals
          </Link>

          <div className="approval-error">
            {error}
          </div>
        </div>
      </main>
    );
  }

  if (!approval) {
    return null;
  }

  // ======================================================
  // DATA
  // ======================================================

  const content = approval.content;

  const title = content?.title || "Untitled Content";

  const project =
    content?.campaign?.name || "Project";

  const platform =
    content?.platform || "N/A";

  const caption =
    content?.caption || "";

  const media =
    content?.media || [];

  const fileCount = media.length;

  const submittedDate = approval.submittedAt
    ? new Date(
        approval.submittedAt
      ).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "N/A";

  // ======================================================
  // UI
  // ======================================================

  return (
    <main className="approval-review-page">
      <div className="approval-review-container">

        <Link
          to="/approvals"
          className="review-back-link"
        >
          ← Back to Approvals
        </Link>

        {/* ERROR */}
        {error && (
          <div className="approval-error">
            {error}
          </div>
        )}

        {/* HEADER */}
        <div className="review-header">
          <h1>{title}</h1>

          <p className="review-project">
            {project}
          </p>
        </div>

        {/* WORKSPACE */}
        <div className="review-workspace">

          {/* IMAGE / MEDIA */}
          <div className="review-image-placeholder">

            {media.length > 0 ? (
              <img loading="lazy" decoding="async"
                src={media[0]}
                alt={title}
                className="review-media-image"
                onError={(event) => {
                  event.currentTarget.style.display =
                    "none";
                }}
              />
            ) : (
              <div className="preview-overlay">
                <span>PHOTO PREVIEW</span>

                <small>
                  No media available
                </small>
              </div>
            )}

          </div>

          {/* INFO */}
          <div className="review-info">

            <p className="review-info-label">
              REVIEW ITEM
            </p>

            <h2>
              Product Photography
            </h2>

            <p>
              {fileCount === 1
                ? "1 file is ready for your review."
                : `${fileCount} files are ready for your review.`}
            </p>

            {/* PLATFORM */}
            <p>
              <strong>Platform:</strong>{" "}
              {platform}
            </p>

            {/* CAPTION */}
            {caption && (
              <div className="review-detail">
                <strong>Caption</strong>

                <p>{caption}</p>
              </div>
            )}

            {/* SUBMITTED DATE */}
            <div className="review-detail">
              <strong>Submitted</strong>

              <p>{submittedDate}</p>
            </div>

            {/* CLIENT REVIEW NOTE */}
            {approval.comment && (
              <div className="review-detail">
                <strong>
                  Client Review Note
                </strong>

                <p>
                  {approval.comment}
                </p>
              </div>
            )}

            {/* ACTIONS */}
            {!approved && (
              <div className="review-actions">

                <button
                  className="review-approve-btn"
                  onClick={handleApprove}
                  disabled={submitting}
                >
                  {submitting
                    ? "Processing..."
                    : "✓ Approve"}
                </button>

                <button
                  className="review-rework-btn"
                  onClick={() => {
                    setShowFeedback(true);
                    setError("");
                  }}
                  disabled={submitting}
                >
                  Request Changes
                </button>

                <Link
                  to="/approvals"
                  className="review-cancel-btn"
                >
                  Back to Approvals
                </Link>

              </div>
            )}

            {/* APPROVED */}
            {approved && (
              <div className="approval-success">
                <strong>
                  ✓ Approved
                </strong>

                <p>
                  This work has been approved
                  successfully.
                </p>
              </div>
            )}

            {/* REQUEST CHANGES FORM */}
            {showFeedback && !approved && (
              <form
                className="feedback-form"
                onSubmit={
                  handleSubmitFeedback
                }
              >
                <label>
                  What changes would you like?
                </label>

                <textarea
                  value={feedback}
                  onChange={(event) =>
                    setFeedback(
                      event.target.value
                    )
                  }
                  placeholder="Describe the changes you need..."
                  rows="5"
                  autoFocus
                  disabled={submitting}
                />

                <div className="feedback-actions">

                  <button
                    type="submit"
                    className="submit-feedback-btn"
                    disabled={
                      !feedback.trim() ||
                      submitting
                    }
                  >
                    {submitting
                      ? "Submitting..."
                      : "Submit Changes"}
                  </button>

                  <button
                    type="button"
                    className="cancel-feedback-btn"
                    onClick={() => {
                      setShowFeedback(false);
                      setFeedback("");
                    }}
                    disabled={submitting}
                  >
                    Cancel
                  </button>

                </div>
              </form>
            )}

          </div>
        </div>
      </div>
    </main>
  );
}

export default ApprovalReview;