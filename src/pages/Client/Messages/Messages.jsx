import { useEffect, useRef, useState } from "react";
import Navbar from "../../../components/Navbar/Navbar";
import "./Messages.css";

function Messages() {
  const [selectedProject, setSelectedProject] = useState(
    "Summer Collection 2026"
  );

  const [message, setMessage] = useState("");
  const [attachment, setAttachment] = useState(null);
  const [attachmentMessage, setAttachmentMessage] = useState("");

  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const [projectMessages, setProjectMessages] = useState({
    "Summer Collection 2026": [
      {
        type: "received",
        text: "Hi Rahul! The first set of product images is ready for your review.",
        time: "10:15 AM",
      },
      {
        type: "sent",
        text: "Great. I'll review the images today.",
        time: "10:18 AM",
      },
      {
        type: "received",
        text: "Perfect. Let us know if you need any changes.",
        time: "10:20 AM",
      },
    ],

    "Urban Stories": [
      {
        type: "received",
        text: "Hi Rahul! The final campaign cut is ready for review.",
        time: "Yesterday",
      },
      {
        type: "sent",
        text: "I'll review it and share my feedback.",
        time: "Yesterday",
      },
    ],
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [selectedProject, projectMessages]);

  const handleSend = (event) => {
    event.preventDefault();

    if (message.trim() === "" && !attachment) return;

    let messageText = message.trim();

    if (attachment) {
      messageText = messageText
        ? `${messageText}\n📎 ${attachment.name}`
        : `📎 ${attachment.name}`;
    }

    const newMessage = {
      type: "sent",
      text: messageText,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setProjectMessages((previousMessages) => ({
      ...previousMessages,
      [selectedProject]: [
        ...previousMessages[selectedProject],
        newMessage,
      ],
    }));

    setMessage("");
    setAttachment(null);
    setAttachmentMessage("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleProjectSelect = (project) => {
    setSelectedProject(project);
    setAttachment(null);
    setAttachmentMessage("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleAttachmentClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setAttachment(file);
    setAttachmentMessage(`Attached: ${file.name}`);
  };

  const removeAttachment = () => {
    setAttachment(null);
    setAttachmentMessage("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const messages = projectMessages[selectedProject] || [];

  return (
    <>
      <Navbar />

      <main className="messages-page">
        <div className="messages-container">

          <div className="messages-header">
            <div>
              <h1>Messages</h1>

              <p className="messages-subtitle">
                Stay connected with the PhotoStreets creative team.
              </p>
            </div>
          </div>

          <div className="messages-layout">

            <aside className="conversation-list">

              <div className="conversation-heading">
                <h2>Projects</h2>
                <span>2</span>
              </div>

              <div
                className={`conversation ${
                  selectedProject === "Summer Collection 2026"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  handleProjectSelect("Summer Collection 2026")
                }
              >
                <div className="conversation-avatar">
                  PS
                </div>

                <div className="conversation-info">
                  <h3>Summer Collection 2026</h3>
                  <p>PhotoStreets Creative</p>
                  <span>Latest message • 10 min ago</span>
                </div>
              </div>

              <div
                className={`conversation ${
                  selectedProject === "Urban Stories"
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  handleProjectSelect("Urban Stories")
                }
              >
                <div className="conversation-avatar">
                  PS
                </div>

                <div className="conversation-info">
                  <h3>Urban Stories</h3>
                  <p>PhotoStreets Creative</p>
                  <span>Yesterday</span>
                </div>
              </div>

            </aside>

            <section className="chat-box">

              <div className="chat-header">
                <div>
                  <p>PROJECT</p>
                  <h2>{selectedProject}</h2>
                </div>

                <span className="online-status">
                  ● Team available
                </span>
              </div>

              <div className="chat-messages">

                {messages.length > 0 ? (
                  messages.map((item, index) => (
                    <div
                      className={`message ${item.type}`}
                      key={index}
                    >
                      {item.type === "received" && (
                        <span className="message-name">
                          PhotoStreets Team
                        </span>
                      )}

                      <p>{item.text}</p>

                      <small>{item.time}</small>
                    </div>
                  ))
                ) : (
                  <div className="empty-chat">
                    <div className="empty-chat-icon">
                      💬
                    </div>

                    <h3>No messages yet</h3>

                    <p>
                      Start a conversation with the
                      PhotoStreets creative team.
                    </p>
                  </div>
                )}

                <div ref={messagesEndRef} />

              </div>

              {attachmentMessage && (
                <div className="attachment-message">
                  <span>{attachmentMessage}</span>

                  {attachment && (
                    <button
                      type="button"
                      onClick={removeAttachment}
                      aria-label="Remove attachment"
                    >
                      ✕
                    </button>
                  )}
                </div>
              )}

              <form
                className="message-input-area"
                onSubmit={handleSend}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  hidden
                  onChange={handleFileChange}
                />

                <button
                  type="button"
                  className="attachment-btn"
                  onClick={handleAttachmentClick}
                  aria-label="Attach file"
                >
                  📎
                </button>

                <input
                  type="text"
                  value={message}
                  onChange={(event) =>
                    setMessage(event.target.value)
                  }
                  placeholder="Write a message..."
                />

                <button
                  type="submit"
                  className="send-btn"
                >
                  Send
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