import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import "./Profile.css";

function Profile() {
  const [showEdit, setShowEdit] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showFaq, setShowFaq] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [showIssue, setShowIssue] = useState(false);
  const [showSupportRequest, setShowSupportRequest] = useState(false);

  const [profileData, setProfileData] = useState({
    name: "Rahul",
    email: "rahul@example.com",
    phone: "+91 98765 43210",
    company: "PhotoStreets",
  });

  const [editProfileData, setEditProfileData] = useState({
    name: "Rahul",
    email: "rahul@example.com",
    phone: "+91 98765 43210",
    company: "PhotoStreets",
  });

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");

  const [issueType, setIssueType] = useState("");
  const [issueDescription, setIssueDescription] = useState("");
  const [issueSubmitted, setIssueSubmitted] = useState(false);

  const [requestType, setRequestType] = useState("");
  const [requestSubject, setRequestSubject] = useState("");
  const [requestDescription, setRequestDescription] = useState("");
  const [requestSubmitted, setRequestSubmitted] = useState(false);

  const activityHistory = [
    {
      id: 1,
      date: "Today",
      time: "2 hours ago",
      type: "approval",
      title: "Approved 4 images",
      project: "Summer Collection 2026",
    },
    {
      id: 2,
      date: "Yesterday",
      time: "Yesterday",
      type: "deliverable",
      title: "12 deliverables uploaded",
      project: "Summer Collection 2026",
    },
    {
      id: 3,
      date: "12 Sep 2026",
      time: "12 Sep 2026",
      type: "creative",
      title: "Creative direction approved",
      project: "Summer Collection 2026",
    },
    {
      id: 4,
      date: "10 Sep 2026",
      time: "10 Sep 2026",
      type: "moodboard",
      title: "Moodboard submitted",
      project: "Summer Collection 2026",
    },
    {
      id: 5,
      date: "08 Sep 2026",
      time: "08 Sep 2026",
      type: "project",
      title: "Project created",
      project: "Summer Collection 2026",
    },
    {
      id: 6,
      date: "05 Sep 2026",
      time: "05 Sep 2026",
      type: "message",
      title: "Message sent to PhotoStreets team",
      project: "Urban Stories",
    },
  ];

  const handleEditProfile = () => {
    setEditProfileData(profileData);
    setShowEdit(true);
  };

  const handleSaveProfile = (event) => {
    event.preventDefault();

    if (
      editProfileData.name.trim() === "" ||
      editProfileData.email.trim() === "" ||
      editProfileData.phone.trim() === ""
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    setProfileData(editProfileData);
    setShowEdit(false);

    alert("Profile updated successfully.");
  };

  const handleChangePassword = () => {
    setPasswordMessage("");

    if (
      currentPassword.trim() === "" ||
      newPassword.trim() === "" ||
      confirmPassword.trim() === ""
    ) {
      setPasswordMessage("Please fill in all fields.");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordMessage(
        "New password must be at least 8 characters."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordMessage("Passwords do not match.");
      return;
    }

    alert("Password changed successfully.");

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPasswordMessage("");
    setShowPassword(false);
  };

  const closePasswordModal = () => {
    setShowPassword(false);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setPasswordMessage("");
  };

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (confirmLogout) {
      window.location.href = "/login";
    }
  };

  const handleHelpSupport = () => {
    setShowHelp(true);
  };

  const handleReportIssue = () => {
    setShowHelp(false);
    setShowIssue(true);
    setIssueSubmitted(false);
  };

  const handleSubmitIssue = () => {
    if (
      issueType.trim() === "" ||
      issueDescription.trim() === ""
    ) {
      alert("Please fill in all fields.");
      return;
    }

    setIssueSubmitted(true);
  };

  const closeIssue = () => {
    setShowIssue(false);
    setIssueType("");
    setIssueDescription("");
    setIssueSubmitted(false);
  };

  const handleSupportRequest = () => {
    setShowHelp(false);
    setShowSupportRequest(true);
    setRequestSubmitted(false);
  };

  const handleSubmitRequest = () => {
    if (
      requestType.trim() === "" ||
      requestSubject.trim() === "" ||
      requestDescription.trim() === ""
    ) {
      alert("Please fill in all fields.");
      return;
    }

    setRequestSubmitted(true);
  };

  const closeSupportRequest = () => {
    setShowSupportRequest(false);
    setRequestType("");
    setRequestSubject("");
    setRequestDescription("");
    setRequestSubmitted(false);
  };

  return (
    <>
      <Navbar />

      <main className="profile-page">
        <div className="profile-container">
          <div className="profile-header">
            <div>
              <h1>Profile</h1>

              <p className="profile-subtitle">
                Manage your account and personal information.
              </p>
            </div>

            <button
              className="edit-profile-btn"
              onClick={handleEditProfile}
            >
              Edit Profile
            </button>
          </div>

          <section className="profile-card">
            <div className="profile-top">
              <div className="profile-avatar">
                {profileData.name.charAt(0).toUpperCase()}
              </div>

              <div className="profile-name">
                <h2>{profileData.name}</h2>
                <p>PhotoStreets Client</p>
              </div>
            </div>

            <div className="profile-divider"></div>

            <div className="profile-info">
              <div className="profile-field">
                <span>FULL NAME</span>
                <strong>{profileData.name}</strong>
              </div>

              <div className="profile-field">
                <span>EMAIL</span>
                <strong>{profileData.email}</strong>
              </div>

              <div className="profile-field">
                <span>PHONE</span>
                <strong>{profileData.phone}</strong>
              </div>

              <div className="profile-field">
                <span>COMPANY</span>
                <strong>{profileData.company}</strong>
              </div>

              <div className="profile-field">
                <span>ACCOUNT TYPE</span>
                <strong>Client</strong>
              </div>

              <div className="profile-field">
                <span>MEMBER SINCE</span>
                <strong>2026</strong>
              </div>
            </div>
          </section>

          <section className="activity-history-card">
            <div className="activity-history-header">
              <div>
                <p className="activity-history-label">
                  ACTIVITY
                </p>

                <h2>Activity & Project History</h2>

                <p>
                  Your recent activity across PhotoStreets projects.
                </p>
              </div>
            </div>

            <div className="activity-timeline">
              {activityHistory.map((activity) => (
                <div
                  className="activity-item"
                  key={activity.id}
                >
                  <div className="activity-marker">
                    <span>
                      {activity.type === "approval" && "✓"}
                      {activity.type === "deliverable" && "↑"}
                      {activity.type === "creative" && "✦"}
                      {activity.type === "moodboard" && "◈"}
                      {activity.type === "project" && "+"}
                      {activity.type === "message" && "↗"}
                    </span>
                  </div>

                  <div className="activity-content">
                    <div className="activity-top">
                      <strong>
                        {activity.title}
                      </strong>

                      <span>
                        {activity.time}
                      </span>
                    </div>

                    <p>
                      {activity.project}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="security-card">
            <div>
              <p className="security-label">SECURITY</p>

              <h2>Account Security</h2>

              <p>
                Keep your account secure by updating your password.
              </p>
            </div>

            <button
              className="security-btn"
              onClick={() => setShowPassword(true)}
            >
              Change Password
            </button>
          </section>

          <section className="logout-card">
            <div>
              <h2>Logout</h2>

              <p>
                Sign out of your PhotoStreets client account.
              </p>
            </div>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </section>

          <section className="help-support-card">
            <div>
              <h2>Help & Support</h2>

              <p>
                Get help with your account, projects, or technical issues.
              </p>
            </div>

            <button
              className="help-support-btn"
              onClick={handleHelpSupport}
            >
              Get Help
            </button>
          </section>
        </div>
      </main>

      {showEdit && (
        <div
          className="profile-modal"
          onClick={() => setShowEdit(false)}
        >
          <div
            className="profile-modal-box"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="profile-modal-header">
              <div>
                <span>ACCOUNT</span>
                <h2>Edit Profile</h2>
              </div>

              <button
                className="profile-close-btn"
                onClick={() => setShowEdit(false)}
              >
                ×
              </button>
            </div>

            <form
              className="profile-form"
              onSubmit={handleSaveProfile}
            >
              <label>
                Full Name

                <input
                  type="text"
                  value={editProfileData.name}
                  onChange={(event) =>
                    setEditProfileData({
                      ...editProfileData,
                      name: event.target.value,
                    })
                  }
                />
              </label>

              <label>
                Email

                <input
                  type="email"
                  value={editProfileData.email}
                  onChange={(event) =>
                    setEditProfileData({
                      ...editProfileData,
                      email: event.target.value,
                    })
                  }
                />
              </label>

              <label>
                Phone

                <input
                  type="text"
                  value={editProfileData.phone}
                  onChange={(event) =>
                    setEditProfileData({
                      ...editProfileData,
                      phone: event.target.value,
                    })
                  }
                />
              </label>

              <label>
                Company

                <input
                  type="text"
                  value={editProfileData.company}
                  onChange={(event) =>
                    setEditProfileData({
                      ...editProfileData,
                      company: event.target.value,
                    })
                  }
                />
              </label>

              <div className="profile-modal-actions">
                <button
                  type="submit"
                  className="save-profile-btn"
                >
                  Save Changes
                </button>

                <button
                  type="button"
                  className="cancel-profile-btn"
                  onClick={() => setShowEdit(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showPassword && (
        <div
          className="profile-modal"
          onClick={closePasswordModal}
        >
          <div
            className="profile-modal-box"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="profile-modal-header">
              <div>
                <span>SECURITY</span>
                <h2>Change Password</h2>
              </div>

              <button
                className="profile-close-btn"
                onClick={closePasswordModal}
              >
                ×
              </button>
            </div>

            <div className="profile-form">
              <label>
                Current Password

                <input
                  type="password"
                  value={currentPassword}
                  onChange={(event) =>
                    setCurrentPassword(event.target.value)
                  }
                  placeholder="Enter current password"
                />
              </label>

              <label>
                New Password

                <input
                  type="password"
                  value={newPassword}
                  onChange={(event) =>
                    setNewPassword(event.target.value)
                  }
                  placeholder="Enter new password"
                />
              </label>

              <label>
                Confirm New Password

                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(event.target.value)
                  }
                  placeholder="Confirm new password"
                />
              </label>

              {passwordMessage && (
                <p className="password-message">
                  {passwordMessage}
                </p>
              )}

              <div className="profile-modal-actions">
                <button
                  className="save-profile-btn"
                  onClick={handleChangePassword}
                >
                  Change Password
                </button>

                <button
                  className="cancel-profile-btn"
                  onClick={closePasswordModal}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showHelp && (
        <div
          className="profile-modal"
          onClick={() => setShowHelp(false)}
        >
          <div
            className="profile-modal-box"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="profile-modal-header">
              <div>
                <span>SUPPORT</span>
                <h2>Help & Support</h2>
              </div>

              <button
                className="profile-close-btn"
                onClick={() => setShowHelp(false)}
              >
                ×
              </button>
            </div>

            <div className="help-options">
              <button
                className="help-option"
                onClick={() => {
                  setShowHelp(false);
                  setShowFaq(true);
                }}
              >
                <strong>FAQ</strong>

                <span>
                  Find answers to common questions.
                </span>
              </button>

              <button
                className="help-option"
                onClick={() => {
                  setShowHelp(false);
                  setShowContact(true);
                }}
              >
                <strong>Contact Support</strong>

                <span>
                  Get in touch with the PhotoStreets support team.
                </span>
              </button>

              <button
                className="help-option"
                onClick={handleReportIssue}
              >
                <strong>Report an Issue</strong>

                <span>
                  Tell us about a problem with your account or project.
                </span>
              </button>

              <button
                className="help-option"
                onClick={handleSupportRequest}
              >
                <strong>Support Request</strong>

                <span>
                  Submit a request for assistance.
                </span>
              </button>
            </div>

            <div className="profile-modal-actions">
              <button
                className="cancel-profile-btn"
                onClick={() => {
                  setShowHelp(false);
                  window.location.href = "/home";
                }}
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      )}

      {showFaq && (
        <div
          className="profile-modal"
          onClick={() => setShowFaq(false)}
        >
          <div
            className="profile-modal-box"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="profile-modal-header">
              <div>
                <span>SUPPORT</span>
                <h2>Frequently Asked Questions</h2>
              </div>

              <button
                className="profile-close-btn"
                onClick={() => setShowFaq(false)}
              >
                ×
              </button>
            </div>

            <div className="faq-list">
              <details>
                <summary>
                  How do I check my project status?
                </summary>

                <p>
                  Open the Projects section to view your active,
                  upcoming, and completed projects.
                </p>
              </details>

              <details>
                <summary>
                  Where can I approve creative work?
                </summary>

                <p>
                  Open Approvals from the navigation bar to review
                  submitted creative work.
                </p>
              </details>

              <details>
                <summary>
                  Where can I download my files?
                </summary>

                <p>
                  Open Deliverables to view and download available
                  project files.
                </p>
              </details>

              <details>
                <summary>
                  How can I contact the project team?
                </summary>

                <p>
                  Open Messages to communicate with the PhotoStreets
                  project team.
                </p>
              </details>

              <details>
                <summary>
                  Where can I see my invoices?
                </summary>

                <p>
                  Open Invoices to view your billing history and
                  invoice details.
                </p>
              </details>

              <details>
                <summary>
                  What should I do if I find a problem?
                </summary>

                <p>
                  Use Help & Support and select Report an Issue or
                  Support Request.
                </p>
              </details>
            </div>

            <div className="profile-modal-actions">
              <button
                className="cancel-profile-btn"
                onClick={() => {
                  setShowFaq(false);
                  setShowHelp(true);
                }}
              >
                Back to Help & Support
              </button>
            </div>
          </div>
        </div>
      )}

      {showContact && (
        <div
          className="profile-modal"
          onClick={() => setShowContact(false)}
        >
          <div
            className="profile-modal-box"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="profile-modal-header">
              <div>
                <span>SUPPORT</span>
                <h2>Contact Support</h2>
              </div>

              <button
                className="profile-close-btn"
                onClick={() => setShowContact(false)}
              >
                ×
              </button>
            </div>

            <div className="support-contact-info">
              <div className="support-contact-item">
                <span>EMAIL</span>
                <strong>support@photostreets.com</strong>
              </div>

              <div className="support-contact-item">
                <span>PHONE</span>
                <strong>+91 98765 43210</strong>
              </div>

              <div className="support-contact-item">
                <span>SUPPORT HOURS</span>
                <strong>
                  Monday–Friday, 10 AM–6 PM
                </strong>
              </div>
            </div>

            <div className="profile-modal-actions">
              <a
                href="mailto:support@photostreets.com"
                className="save-profile-btn"
                style={{
                  textDecoration: "none",
                  textAlign: "center",
                  boxSizing: "border-box",
                }}
              >
                Send Email
              </a>

              <button
                className="cancel-profile-btn"
                onClick={() => {
                  setShowContact(false);
                  setShowHelp(true);
                }}
              >
                Back
              </button>
            </div>
          </div>
        </div>
      )}

      {showIssue && (
        <div
          className="profile-modal"
          onClick={closeIssue}
        >
          <div
            className="profile-modal-box"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="profile-modal-header">
              <div>
                <span>SUPPORT</span>
                <h2>Report an Issue</h2>
              </div>

              <button
                className="profile-close-btn"
                onClick={closeIssue}
              >
                ×
              </button>
            </div>

            {!issueSubmitted ? (
              <div className="profile-form">
                <label>
                  Issue Type

                  <select
                    value={issueType}
                    onChange={(event) =>
                      setIssueType(event.target.value)
                    }
                  >
                    <option value="">
                      Select issue type
                    </option>

                    <option value="Account">
                      Account
                    </option>

                    <option value="Project">
                      Project
                    </option>

                    <option value="Deliverables">
                      Deliverables
                    </option>

                    <option value="Invoices">
                      Invoices
                    </option>

                    <option value="Technical Problem">
                      Technical Problem
                    </option>

                    <option value="Other">
                      Other
                    </option>
                  </select>
                </label>

                <label>
                  Description

                  <textarea
                    value={issueDescription}
                    onChange={(event) =>
                      setIssueDescription(event.target.value)
                    }
                    placeholder="Describe the issue..."
                    rows="5"
                  />
                </label>

                <div className="profile-modal-actions">
                  <button
                    className="save-profile-btn"
                    onClick={handleSubmitIssue}
                  >
                    Submit Issue
                  </button>

                  <button
                    className="cancel-profile-btn"
                    onClick={closeIssue}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="issue-success">
                  <strong>✓ Issue Reported</strong>

                  <p>
                    Your issue has been submitted successfully.
                  </p>
                </div>

                <div className="profile-modal-actions">
                  <button
                    className="save-profile-btn"
                    onClick={closeIssue}
                  >
                    Done
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {showSupportRequest && (
        <div
          className="profile-modal"
          onClick={closeSupportRequest}
        >
          <div
            className="profile-modal-box"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="profile-modal-header">
              <div>
                <span>SUPPORT</span>
                <h2>Support Request</h2>
              </div>

              <button
                className="profile-close-btn"
                onClick={closeSupportRequest}
              >
                ×
              </button>
            </div>

            {!requestSubmitted ? (
              <div className="profile-form">
                <label>
                  Request Type

                  <select
                    value={requestType}
                    onChange={(event) =>
                      setRequestType(event.target.value)
                    }
                  >
                    <option value="">
                      Select request type
                    </option>

                    <option value="Project Assistance">
                      Project Assistance
                    </option>

                    <option value="Technical Support">
                      Technical Support
                    </option>

                    <option value="Account Assistance">
                      Account Assistance
                    </option>

                    <option value="Billing">
                      Billing
                    </option>

                    <option value="Other">
                      Other
                    </option>
                  </select>
                </label>

                <label>
                  Subject

                  <input
                    type="text"
                    value={requestSubject}
                    onChange={(event) =>
                      setRequestSubject(event.target.value)
                    }
                    placeholder="Enter request subject"
                  />
                </label>

                <label>
                  Description

                  <textarea
                    value={requestDescription}
                    onChange={(event) =>
                      setRequestDescription(event.target.value)
                    }
                    placeholder="Describe your request..."
                    rows="5"
                  />
                </label>

                <div className="profile-modal-actions">
                  <button
                    className="save-profile-btn"
                    onClick={handleSubmitRequest}
                  >
                    Submit Request
                  </button>

                  <button
                    className="cancel-profile-btn"
                    onClick={closeSupportRequest}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="issue-success">
                  <strong>
                    ✓ Request Submitted
                  </strong>

                  <p>
                    Your support request has been submitted successfully.
                  </p>
                </div>

                <div className="profile-modal-actions">
                  <button
                    className="save-profile-btn"
                    onClick={closeSupportRequest}
                  >
                    Done
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Profile;