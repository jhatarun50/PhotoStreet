import { useEffect, useRef, useState } from "react";
import Navbar from "../../../components/Navbar/Navbar";
import { clientApiFetch } from "../../../services/clientApi";
import "./Messages.css";

function Messages() {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);

  const [messages, setMessages] = useState([]);
  const [unreadCounts, setUnreadCounts] = useState({});
  const [message, setMessage] = useState("");

  const [loadingProjects, setLoadingProjects] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);

  const [error, setError] = useState("");

  const messagesEndRef = useRef(null);

  // =====================================================
  // LOAD CLIENT PROJECTS
  // =====================================================

  useEffect(() => {
    const loadProjects = async () => {
      try {
        setLoadingProjects(true);
        setError("");

        const data = await clientApiFetch(
          "/client/projects"
        );

        const projectList = data.projects || [];

        setProjects(projectList);

        // Automatically select first project
        if (projectList.length > 0) {
          setSelectedProject(projectList[0]);
        }
      } catch (err) {
        console.error("Projects loading error:", err);

        setError(
          err.message || "Failed to load projects"
        );
      } finally {
        setLoadingProjects(false);
      }
    };

    loadProjects();
  }, []);
  useEffect(() => {
    const loadUnreadMessages = async () => {
      try {
        const data = await clientApiFetch(
          "/messages/unread"
        );
  
        const unreadMessages = data.messages || [];
  
        const counts = {};
  
        unreadMessages.forEach((item) => {
          const projectId =
            item.project?._id || item.project;
  
          if (!projectId) return;
  
          counts[projectId] =
            (counts[projectId] || 0) + 1;
        });
  
        setUnreadCounts(counts);
  
      } catch (err) {
        console.error(
          "Unread messages error:",
          err
        );
      }
    };
  
    loadUnreadMessages();
  }, []);
  // =====================================================
  // LOAD PROJECT MESSAGES
  // =====================================================

  useEffect(() => {
    if (!selectedProject?._id) return;
  
    const loadMessages = async () => {
      try {
        setLoadingMessages(true);
        setError("");
  
        // ==========================================
        // 1. LOAD PROJECT MESSAGES
        // ==========================================
  
        const data = await clientApiFetch(
          `/messages/project/${selectedProject._id}`
        );
  
        setMessages(data.messages || []);
  
        // ==========================================
        // 2. MARK PROJECT MESSAGES AS READ
        // ==========================================
  
        try {
          await clientApiFetch(
            `/messages/project/${selectedProject._id}/read`,
            {
              method: "PUT",
            }
          );
  
          console.log(
            "Project messages marked as read"
          );
        } catch (readError) {
          console.error(
            "Mark messages as read error:",
            readError
          );
        }
  
      } catch (err) {
        console.error(
          "Messages loading error:",
          err
        );
  
        setError(
          err.message ||
            "Failed to load messages"
        );
  
        setMessages([]);
  
      } finally {
        setLoadingMessages(false);
      }
    };
  
    loadMessages();
  }, [selectedProject]);

  // =====================================================
  // AUTO SCROLL
  // =====================================================

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  // =====================================================
  // SEND MESSAGE
  // =====================================================

  const handleSend = async (event) => {
    event.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage) return;

    if (!selectedProject?._id) return;

    try {
      setSending(true);
      setError("");

      const data = await clientApiFetch(
        `/messages/project/${selectedProject._id}`,
        {
          method: "POST",
          body: JSON.stringify({
            message: trimmedMessage,
          }),
        }
      );

      // Add newly created message to chat
      if (data.data) {
        setMessages((previousMessages) => [
          ...previousMessages,
          data.data,
        ]);
      }

      setMessage("");
    } catch (err) {
      console.error("Send message error:", err);

      setError(
        err.message || "Failed to send message"
      );
    } finally {
      setSending(false);
    }
  };

  // =====================================================
  // SELECT PROJECT
  // =====================================================

  const handleProjectSelect = (project) => {
    setSelectedProject(project);
    setMessages([]);
  
    // Remove unread badge immediately
    setUnreadCounts((previousCounts) => {
      const updatedCounts = {
        ...previousCounts,
      };
  
      delete updatedCounts[project._id];
  
      return updatedCounts;
    });
  };

  // =====================================================
  // FORMAT MESSAGE TIME
  // =====================================================

  const formatMessageTime = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // =====================================================
  // PROJECT COUNT
  // =====================================================

  const projectCount = projects.length;

  return (
    <>
      <Navbar />

      <main className="messages-page">
        <div className="messages-container">

          {/* =================================================
              HEADER
          ================================================= */}

          <div className="messages-header">
            <div>
              <h1>Messages</h1>

              <p className="messages-subtitle">
                Stay connected with the PhotoStreets creative team.
              </p>
            </div>
          </div>

          {/* =================================================
              ERROR
          ================================================= */}

          {error && (
            <div className="messages-error">
              {error}
            </div>
          )}

          <div className="messages-layout">

            {/* =================================================
                PROJECT SIDEBAR
            ================================================= */}

            <aside className="conversation-list">

              <div className="conversation-heading">
                <h2>Projects</h2>

                <span>
                  {loadingProjects
                    ? "..."
                    : projectCount}
                </span>
              </div>

              {/* LOADING PROJECTS */}

              {loadingProjects && (
                <div className="conversation-loading">
                  Loading projects...
                </div>
              )}

              {/* NO PROJECTS */}

              {!loadingProjects &&
                projects.length === 0 && (
                  <div className="conversation-loading">
                    No projects found.
                  </div>
                )}

              {/* PROJECTS */}

              {!loadingProjects &&
                projects.map((project) => (
                  <div
                    key={project._id}
                    className={`conversation ${
                      selectedProject?._id === project._id
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      handleProjectSelect(project)
                    }
                  >
                    <div className="conversation-avatar">
                      PS
                    </div>

                    <div className="conversation-info">

                      <h3>
                        {project.name ||
                          project.title ||
                          `Project ${project._id}`}
                      </h3>

                      <p>
                        PhotoStreets Creative
                      </p>

                      <div className="conversation-meta">
  <span>
    {project.projectNumber ||
      "Project"}
  </span>

  {unreadCounts[project._id] > 0 && (
    <strong className="unread-badge">
      {unreadCounts[project._id]}
    </strong>
  )}
</div>

                    </div>
                  </div>
                ))}
            </aside>

            {/* =================================================
                CHAT BOX
            ================================================= */}

            <section className="chat-box">

              {/* CHAT HEADER */}

              <div className="chat-header">

                <div>

                  <p>PROJECT</p>

                  <h2>
                    {selectedProject?.name ||
                      "Select a project"}
                  </h2>

                </div>

                <span className="online-status">
                  ● Team available
                </span>

              </div>

              {/* =================================================
                  CHAT MESSAGES
              ================================================= */}

              <div className="chat-messages">

                {/* LOADING */}

                {loadingMessages && (
                  <div className="empty-chat">
                    <div className="empty-chat-icon">
                      💬
                    </div>

                    <h3>
                      Loading messages...
                    </h3>
                  </div>
                )}

                {/* EMPTY */}

                {!loadingMessages &&
                  messages.length === 0 &&
                  selectedProject && (
                    <div className="empty-chat">

                      <div className="empty-chat-icon">
                        💬
                      </div>

                      <h3>
                        No messages yet
                      </h3>

                      <p>
                        Start a conversation with
                        the PhotoStreets creative team.
                      </p>

                    </div>
                  )}

                {/* MESSAGES */}

                {!loadingMessages &&
                  messages.map((item) => {

                    const isClient =
                      item.senderType === "client";

                    return (
                      <div
                        className={`message ${
                          isClient
                            ? "sent"
                            : "received"
                        }`}
                        key={item._id}
                      >

                        {!isClient && (
                          <span className="message-name">
                            PhotoStreets Team
                          </span>
                        )}

                        <p>
                          {item.message}
                        </p>

                        <small>
                          {formatMessageTime(
                            item.createdAt
                          )}
                        </small>

                      </div>
                    );
                  })}

                <div ref={messagesEndRef} />

              </div>

              {/* =================================================
                  MESSAGE INPUT
              ================================================= */}

              <form
                className="message-input-area"
                onSubmit={handleSend}
              >

                <button
                  type="button"
                  className="attachment-btn"
                  disabled
                  title="Attachments coming next"
                >
                  📎
                </button>

                <input
                  type="text"
                  value={message}
                  onChange={(event) =>
                    setMessage(event.target.value)
                  }
                  placeholder={
                    selectedProject
                      ? "Write a message..."
                      : "Select a project first..."
                  }
                  disabled={
                    !selectedProject || sending
                  }
                />

                <button
                  type="submit"
                  className="send-btn"
                  disabled={
                    !selectedProject ||
                    !message.trim() ||
                    sending
                  }
                >
                  {sending ? "Sending..." : "Send"}
                </button>

              </form>

            </section>

          </div>

        </div>
      </main>
    </>
  );
}

export default Messages;