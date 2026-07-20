import Layout from "../components/Layout";
import { notificationAPI } from "../services/api";
import { useState, useEffect } from "react";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      const res = await notificationAPI.getAll();
      setNotifications(res.data.notifications || []);
    } catch (err) {
      console.error("Failed to fetch notifications", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleMarkAsRead = async (id) => {
    try {
      await notificationAPI.markAsRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, read: true } : n))
      );
    } catch (err) {
      console.error("Failed to mark as read", err);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await notificationAPI.markAllAsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    } catch (err) {
      console.error("Failed to mark all as read", err);
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <Layout title="Notifications">
      <div className="page-header">
        <h1>🔔 Notifications</h1>
        {unreadCount > 0 && (
          <button className="btn small secondary" onClick={handleMarkAllAsRead}>
            Mark all as read ({unreadCount})
          </button>
        )}
      </div>

      {loading ? (
        <div className="loading-spinner"><div className="spinner"></div></div>
      ) : notifications.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔔</div>
          <h3>No notifications</h3>
          <p>You're all caught up!</p>
        </div>
      ) : (
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          {notifications.map((n) => (
            <div
              key={n._id}
              className={`notification-item ${!n.read ? "unread" : ""}`}
              onClick={() => handleMarkAsRead(n._id)}
              style={{ padding: "16px 20px" }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                <div style={{ fontSize: "24px" }}>
                  {n.type === "medication" ? "💊" : n.type === "appointment" ? "📅" : n.type === "missed" ? "⚠️" : "📋"}
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: "15px", marginBottom: "4px" }}>{n.title}</h4>
                  <p style={{ fontSize: "14px", color: "var(--text-light)", marginBottom: "4px" }}>{n.message}</p>
                  <small style={{ color: "var(--text-light)" }}>
                    {new Date(n.createdAt).toLocaleString()}
                  </small>
                </div>
                {!n.read && (
                  <div style={{
                    width: "8px", height: "8px", borderRadius: "50%",
                    background: "var(--primary)", flexShrink: 0, marginTop: "8px",
                  }} />
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
}