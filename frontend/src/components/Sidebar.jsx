import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const links = [
    { to: "/dashboard", icon: "📊", label: "Dashboard" },
    { to: "/doctors", icon: "👨‍⚕️", label: "Doctors" },
    { to: "/medicines", icon: "💊", label: "Medicines" },
    { to: "/appointments", icon: "📅", label: "Appointments" },
    { to: "/calendar", icon: "🗓️", label: "Calendar" },
    { to: "/reports", icon: "📈", label: "Reports" },
    { to: "/notifications", icon: "🔔", label: "Notifications" },
    { to: "/profile", icon: "👤", label: "Profile" },
    { to: "/settings", icon: "⚙️", label: "Settings" },
  ];

  return (
    <div className={`sidebar ${open ? "open" : ""}`}>
      <div className="sidebar-logo">
        <span style={{ fontSize: "28px" }}>🏥</span>
        <h2>Medora</h2>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">Main</div>
        {links.slice(0, 6).map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => (isActive ? "active" : "")}
            onClick={onClose}
          >
            <span className="nav-icon">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}

        <div className="nav-section">Account</div>
        {links.slice(6).map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => (isActive ? "active" : "")}
            onClick={onClose}
          >
            <span className="nav-icon">{link.icon}</span>
            {link.label}
          </NavLink>
        ))}

        <div style={{ marginTop: "20px", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "16px" }}>
          <div style={{ padding: "8px 16px", fontSize: "13px", color: "rgba(255,255,255,0.5)" }}>
            {user?.name}
          </div>
          <button onClick={handleLogout}>
            <span className="nav-icon">🚪</span>
            Logout
          </button>
        </div>
      </nav>
    </div>
  );
}