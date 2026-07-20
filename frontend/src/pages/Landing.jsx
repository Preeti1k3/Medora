import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) navigate("/dashboard");
  }, [user, navigate]);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #e0f2fe 0%, #f0fdf4 50%, #f5f3ff 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: "80px", marginBottom: "20px" }}>🏥</div>
      <h1
        style={{
          fontSize: "48px",
          fontWeight: "800",
          background: "linear-gradient(135deg, #0ea5e9, #8b5cf6)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          marginBottom: "12px",
        }}
      >
        Medora
      </h1>
      <p
        style={{
          fontSize: "20px",
          color: "#64748b",
          maxWidth: "500px",
          marginBottom: "40px",
          lineHeight: "1.6",
        }}
      >
        Your complete healthcare management solution. Track medications, manage
        doctor visits, and stay on top of your health journey.
      </p>

      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
        <Link to="/login" className="btn primary" style={{ padding: "14px 40px", fontSize: "16px" }}>
          Sign In
        </Link>
        <Link to="/register" className="btn secondary" style={{ padding: "14px 40px", fontSize: "16px" }}>
          Create Account
        </Link>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "24px",
          maxWidth: "800px",
          marginTop: "60px",
          width: "100%",
        }}
      >
        {[
          { icon: "💊", title: "Medication Tracking", desc: "Never miss a dose with smart reminders" },
          { icon: "👨‍⚕️", title: "Doctor Management", desc: "Keep all your doctor info in one place" },
          { icon: "📅", title: "Appointment Scheduler", desc: "Manage appointments effortlessly" },
          { icon: "📊", title: "Health Reports", desc: "Visualize your health journey" },
        ].map((feature) => (
          <div
            key={feature.title}
            style={{
              background: "white",
              padding: "24px",
              borderRadius: "16px",
              boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)",
            }}
          >
            <div style={{ fontSize: "36px", marginBottom: "12px" }}>{feature.icon}</div>
            <h3 style={{ fontSize: "16px", marginBottom: "8px" }}>{feature.title}</h3>
            <p style={{ fontSize: "14px", color: "#64748b" }}>{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}