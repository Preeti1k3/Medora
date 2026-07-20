import Layout from "../components/Layout";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { doctorAPI } from "../services/api";
import { appointmentAPI } from "../services/api";

export default function AddConsultation() {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [form, setForm] = useState({
    date: new Date().toISOString().split("T")[0],
    time: "",
    location: "",
    purpose: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const res = await doctorAPI.getById(doctorId);
        setDoctor(res.data);
      } catch (err) {
        console.error("Failed to fetch doctor", err);
      }
    };
    fetchDoctor();
  }, [doctorId]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.date || !form.time) {
      setError("Date and time are required");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await appointmentAPI.create({
        doctor: doctorId,
        doctorName: doctor?.name || "",
        ...form,
      });
      navigate("/appointments");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create appointment");
    }
    setLoading(false);
  };

  return (
    <Layout title="Schedule Appointment">
      <div className="card" style={{ maxWidth: "600px", margin: "0 auto" }}>
        <h2 style={{ marginBottom: "24px" }}>📅 Schedule Appointment</h2>

        {doctor && (
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px", padding: "16px", background: "var(--bg)", borderRadius: "var(--radius-sm)" }}>
            <div style={{ fontSize: "32px" }}>👨‍⚕️</div>
            <div>
              <strong>{doctor.name}</strong>
              <p style={{ color: "var(--text-light)", fontSize: "14px" }}>{doctor.specialization}</p>
            </div>
          </div>
        )}

        {error && (
          <div style={{ color: "var(--danger)", marginBottom: "16px", fontSize: "14px" }}>{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Date *</label>
              <input name="date" type="date" value={form.date} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Time *</label>
              <input name="time" type="time" value={form.time} onChange={handleChange} />
            </div>
          </div>

          <div className="form-group">
            <label>Location</label>
            <input name="location" value={form.location} onChange={handleChange} placeholder="Hospital or clinic name" />
          </div>

          <div className="form-group">
            <label>Purpose</label>
            <input name="purpose" value={form.purpose} onChange={handleChange} placeholder="Reason for visit" />
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Additional notes..." />
          </div>

          <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
            <button type="submit" className="btn primary" disabled={loading}>
              {loading ? "Scheduling..." : "Schedule Appointment"}
            </button>
            <button type="button" className="btn secondary" onClick={() => navigate("/doctors")}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
}