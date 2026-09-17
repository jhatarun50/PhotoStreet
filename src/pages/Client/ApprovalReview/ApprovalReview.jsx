import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./ApprovalReview.css";

function ApprovalReview() {
  const { id } = useParams();

  const approvalData = {
    "1": {
      title: "Product Photography — Round 1",
      project: "Summer Collection 2026",
      type: "Product Photography",
      previewType: "PHOTO PREVIEW",
      fileLabel: "images",
      fileCount: 12,
    },
    "2": {
      title: "Campaign Video — Final Cut",
      project: "Urban Stories",
      type: "Campaign Video",
      previewType: "VIDEO PREVIEW",
      fileLabel: "video",
      fileCount: 1,
    },
  };

  const approval = approvalData[id] || approvalData["1"];

  const [currentImage, setCurrentImage] = useState(1);
  const [approved, setApproved] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleApprove = () => {
    const confirmed = window.confirm(
      "Are you sure you want to approve this work?"
    );

    if (!confirmed) {
      return;
    }

    setApproved(true);
    setShowFeedback(false);
  };

  const handleSubmitFeedback = (event) => {
    event.preventDefault();

    if (feedback.trim() === "") {
      return;
    }

    setSubmitted(true);
    setShowFeedback(false);
    setFeedback("");
  };

  return (
    <main className="approval-review-page">
      <div className="approval-review-container">
        <Link to="/approvals" className="review-back-link">
          ← Back to Approvals
        </Link>

        <div className="review-header">
          <h1>{approval.title}</h1>

          <p className="review-project">
            {approval.project}
          </p>
        </div>

        <div className="review-workspace">
          <div className="review-image-placeholder">
            <div className="preview-overlay">
              <span>{approval.previewType}</span>

              <small>
                {approval.fileLabel === "images"
                  ? `Image ${String(currentImage).padStart(2, "0")} of ${approval.fileCount}`
                  : `Video 01 of ${approval.fileCount}`}
              </small>

              {approval.fileLabel === "images" && (
                <div className="preview-controls">
                  <button
                    onClick={() =>
                      setCurrentImage((current) =>
                        Math.max(1, current - 1)
                      )
                    }
                    disabled={currentImage === 1}
                  >
                    ← Previous
                  </button>

                  <button
                    onClick={() =>
                      setCurrentImage((current) =>
                        Math.min(
                          approval.fileCount,
                          current + 1
                        )
                      )
                    }
                    disabled={
                      currentImage === approval.fileCount
                    }
                  >
                    Next →
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="review-info">
            <p className="review-info-label">
              REVIEW ITEM
            </p>

            <h2>{approval.type}</h2>

            <p>
              {approval.fileCount}{" "}
              {approval.fileLabel} are ready for your review.
            </p>

            {!approved && (
              <div className="review-actions">
                <button
                  className="review-approve-btn"
                  onClick={handleApprove}
                >
                  ✓ Approve
                </button>

                <button
                  className="review-rework-btn"
                  onClick={() => {
                    setShowFeedback(true);
                    setSubmitted(false);
                  }}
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

            {approved && (
              <div className="approval-success">
                <strong>✓ Approved</strong>

                <p>
                  This work has been approved successfully.
                </p>
              </div>
            )}

            {submitted && !approved && (
              <p className="approval-success">
                ✓ Your change request has been submitted.
              </p>
            )}

            {showFeedback && !approved && (
              <form
                className="feedback-form"
                onSubmit={handleSubmitFeedback}
              >
                <label>
                  What changes would you like?
                </label>

                <textarea
                  value={feedback}
                  onChange={(event) =>
                    setFeedback(event.target.value)
                  }
                  placeholder="Describe the changes you need..."
                  rows="5"
                  autoFocus
                />

                <div className="feedback-actions">
                  <button
                    type="submit"
                    className="submit-feedback-btn"
                    disabled={!feedback.trim()}
                  >
                    Submit Changes
                  </button>

                  <button
                    type="button"
                    className="cancel-feedback-btn"
                    onClick={() => {
                      setShowFeedback(false);
                      setFeedback("");
                    }}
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