import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import "./Approvals.css";

function Approvals() {
  const [approved, setApproved] = useState({});
  const [showChanges, setShowChanges] = useState(null);
  const [changes, setChanges] = useState("");
  const [submitted, setSubmitted] = useState({});

  const handleApprove = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to approve this work?"
    );

    if (!confirmed) {
      return;
    }

    setApproved({
      ...approved,
      [id]: true,
    });
  };

  const handleChanges = (id) => {
    setShowChanges(id);
    setChanges("");
  };

  const handleSubmitChanges = (event, id) => {
    event.preventDefault();

    if (changes.trim() === "") {
      return;
    }

    setSubmitted({
      ...submitted,
      [id]: true,
    });

    setShowChanges(null);
    setChanges("");
  };

  const handleCancelChanges = () => {
    setShowChanges(null);
    setChanges("");
  };

  const approvals = [
    {
      id: 1,
      type: "PRODUCT PHOTOGRAPHY",
      title: "Summer Collection — Round 1",
      project: "Summer Collection 2026",
      files: "12 images",
      date: "Submitted 14 Sep 2026",
      preview: "PHOTO REVIEW",
    },
    {
      id: 2,
      type: "CAMPAIGN VIDEO",
      title: "Urban Stories — Final Cut",
      project: "Urban Stories",
      files: "1 video",
      date: "Submitted 12 Sep 2026",
      preview: "VIDEO REVIEW",
      second: true,
    },
  ];

  const pendingApprovals = approvals.filter(
    (approval) =>
      !approved[approval.id] &&
      !submitted[approval.id]
  );

  return (
    <>
      <Navbar />

      <main className="approvals-page">
        <div className="approvals-container">
          <div className="approvals-header">
            <div>
              <h1>Approvals</h1>

              <p className="approvals-subtitle">
                Review and approve creative work from your projects.
              </p>
            </div>
          </div>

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

            {pendingApprovals.length === 0 ? (
              <div className="no-approvals">
                <div className="no-approvals-icon">✓</div>

                <h3>All caught up</h3>

                <p>
                  You have no pending approvals right now.
                </p>
              </div>
            ) : (
              <div className="approval-grid">
                {approvals.map((approval) => (
                  <div
                    className="approval-card"
                    key={approval.id}
                  >
                    <div
                      className={`approval-preview ${
                        approval.second
                          ? "approval-preview-two"
                          : ""
                      }`}
                    >
                      <span>{approval.preview}</span>
                    </div>

                    <div className="approval-info">
                      <p className="approval-type">
                        {approval.type}
                      </p>

                      <h3>{approval.title}</h3>

                      <p className="approval-project">
                        {approval.project}
                      </p>

                      <div className="approval-meta">
                        <span>{approval.files}</span>
                        <span>•</span>
                        <span>{approval.date}</span>
                      </div>

                      {approved[approval.id] ? (
                        <div className="approval-success">
                          ✓ Approved successfully
                        </div>
                      ) : submitted[approval.id] ? (
                        <div className="approval-success">
                          ✓ Change request submitted
                        </div>
                      ) : (
                        <>
                          <div className="approval-actions">
                            <Link
                              to={`/approval-review/${approval.id}`}
                              className="view-btn"
                            >
                              View & Review
                            </Link>

                            <button
                              className="approve-btn"
                              onClick={() =>
                                handleApprove(approval.id)
                              }
                            >
                              ✓ Approve
                            </button>

                            <button
                              className="rework-btn"
                              onClick={() =>
                                handleChanges(approval.id)
                              }
                            >
                              Request Changes
                            </button>
                          </div>

                          {showChanges === approval.id && (
                            <form
                              className="changes-form"
                              onSubmit={(event) =>
                                handleSubmitChanges(
                                  event,
                                  approval.id
                                )
                              }
                            >
                              <label>
                                What changes would you like?
                              </label>

                              <textarea
                                value={changes}
                                onChange={(event) =>
                                  setChanges(
                                    event.target.value
                                  )
                                }
                                placeholder="Describe the changes..."
                                rows="4"
                                autoFocus
                              />

                              <div className="changes-actions">
                                <button
                                  type="submit"
                                  className="submit-changes-btn"
                                  disabled={!changes.trim()}
                                >
                                  Submit Changes
                                </button>

                                <button
                                  type="button"
                                  className="rework-btn"
                                  onClick={
                                    handleCancelChanges
                                  }
                                >
                                  Cancel
                                </button>
                              </div>
                            </form>
                          )}
                        </>
                      )}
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

export default Approvals;