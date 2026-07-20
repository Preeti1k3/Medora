import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { authAPI } from "../services/api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Settings() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [passwordForm, setPasswordForm] = useState({ currentPassword: "", newPassword: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  const handleChangePassword = async () => {
    if (!passwordForm.currentPassword || !passwordForm.newPassword) {
      setMessage("Please fill in both fields");
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      setMessage("New password must be at least 6 characters");
      return;
    }
    setLoading(true);
    setMessage("");
    try {
      await authAPI.changePassword(passwordForm);
      setMessage("Password changed successfully!");
      setPasswordForm({ currentPassword: "", newPassword: "" });
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to change password");
    }
    setLoading(false);
  };

  const handleDeleteAccount = async () => {
    if (window.confirm("Are you sure you want to delete your account? This cannot be undone!")) {
      try {
        await authAPI.deleteAccount();
        logout();
        navigate("/login");
      } catch (err) {
        setMessage(err.response?.data?.message || "Failed to delete account");
      }
    }
  };

  return (
    <Layout title="Settings">
      {message && (
        <div style={{
          padding: "12px 16px",
          borderRadius: "var(--radius-sm)",
          background: message.includes("success") ? "#d1fae5" : "#fee2e2",
          color: message.includes("success") ? "#059669" : "#dc2626",
          marginBottom: "16px",
          fontSize: "14px",
          maxWidth: "600px",
        }}>
          {message}
        </div>
      )}

      <div className="settings-section" style={{ maxWidth: "600px" }}>
        <h3>🎨 Appearance</h3>
        <div className="setting-row">
          <div>
            <div className="setting-label">Dark Mode</div>
            <div className="setting-desc">Toggle between light and dark theme</div>
          </div>
          <button
            className={`btn small ${theme === "dark" ? "primary" : "secondary"}`}
            onClick={toggleTheme}
          >
            {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
          </button>
        </div>
      </div>

      <div className="settings-section" style={{ maxWidth: "600px" }}>
        <h3>🔒 Change Password</h3>
        <div className="form-group">
          <label>Current Password</label>
          <input
            type="password"
            value={passwordForm.currentPassword}
            onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
            placeholder="Enter current password"
          />
        </div>
        <div className="form-group">
          <label>New Password</label>
          <input
            type="password"
            value={passwordForm.newPassword}
            onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
            placeholder="Enter new password (min 6 characters)"
          />
        </div>
        <button className="btn primary" onClick={handleChangePassword} disabled={loading}>
          {loading ? "Changing..." : "Change Password"}
        </button>
      </div>

      <div className="settings-section" style={{ maxWidth: "600px" }}>
        <h3>⚠️ Danger Zone</h3>
        <div className="setting-row">
          <div>
            <div className="setting-label">Delete Account</div>
            <div className="setting-desc">Permanently delete your account and all data</div>
          </div>
          <button className="btn small danger" onClick={handleDeleteAccount}>
            Delete Account
          </button>
        </div>
      </div>
    </Layout>
  );
}