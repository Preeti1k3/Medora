import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "40px",
      }}
    >
      <div style={{ fontSize: "80px", marginBottom: "20px" }}>🔍</div>
      <h1 style={{ fontSize: "48px", fontWeight: "800", marginBottom: "12px" }}>404</h1>
      <p style={{ fontSize: "18px", color: "var(--text-light)", marginBottom: "32px" }}>
        Page not found
      </p>
      <Link to="/" className="btn primary" style={{ padding: "14px 40px" }}>
        Go Home
      </Link>
    </div>
  );
}