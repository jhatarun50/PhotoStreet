import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../../components/Navbar/Navbar";
import "./Notifications.css";

function Notifications() {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      icon: "✓",
      type: "APPROVAL",
      title: "Approval requested",
      description:
        "Product Photography — Round 1 is ready for your review.",
      time: "2 hours ago",
      unread: true,
      link: "/approvals",
    },
    {
      id: 2,
      icon: "📸",
      type: "DELIVERABLE",
      title: "New files uploaded",
      description:
        "New Summer Collection files are available in Deliverables.",
      time: "5 hours ago",
      unread: true,
      link: "/deliverables",
    },
    {
      id: 3,
      icon: "📅",
      type: "PROJECT",
      title: "Shoot scheduled",
      description:
        "Your Summer Collection shoot is scheduled for 18 Sep 2026.",
      time: "Yesterday",
      unread: false,
      link: "/projects/1",
    },
    {
      id: 4,
      icon: "💬",
      type: "MESSAGE",
      title: "New message from PhotoStreets Team",
      description:
        "The creative team has sent you a new project message.",
      time: "Yesterday",
      unread: false,
      link: "/messages",
    },
    {
      id: 5,
      icon: "💳",
      type: "INVOICE",
      title: "Invoice generated",
      description:
        "A new invoice has been generated for your project.",
      time: "2 days ago",
      unread: false,
      link: "/invoices",
    },
    {
      id: 6,
      icon: "✓",
      type: "PROJECT",
      title: "Project milestone completed",
      description:
        "Editing and retouching has been completed.",
      time: "3 days ago",
      unread: false,
      link: "/projects/1",
    },
  ]);

  const handleMarkAllAsRead = () => {
    setNotifications(
      notifications.map((notification) => ({
        ...notification,
        unread: false,
      }))
    );
  };

  const handleNotificationClick = (notification) => {
    setNotifications(
      notifications.map((item) =>
        item.id === notification.id
          ? { ...item, unread: false }
          : item
      )
    );

    navigate(notification.link);
  };

  return (
    <>
      <Navbar />

      <main className="notifications-page">
        <div className="notifications-container">
          <div className="notifications-header">
            <div>
              <h1>Notifications</h1>

              <p className="notifications-subtitle">
                Stay updated with your projects, approvals, files,
                messages, and payments.
              </p>
            </div>

            <button
              className="mark-read-btn"
              onClick={handleMarkAllAsRead}
            >
              Mark all as read
            </button>
          </div>

          <div className="notifications-list">
            {notifications.map((notification) => (
              <div
                className={`notification-card ${
                  notification.unread ? "unread" : ""
                }`}
                key={notification.id}
                onClick={() =>
                  handleNotificationClick(notification)
                }
              >
                <div className="notification-icon">
                  {notification.icon}
                </div>

                <div className="notification-content">
                  <span>{notification.type}</span>

                  <h3>{notification.title}</h3>

                  <p>{notification.description}</p>

                  <small>{notification.time}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}

export default Notifications;