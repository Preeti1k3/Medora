import Layout from "../components/Layout";
import { useParams, useNavigate } from "react-router-dom";
import { doctorAPI } from "../services/api";
import { useEffect, useState } from "react";

export default function DoctorDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const res = await doctorAPI.getById(id);
        setDoctor(res.data);
      } catch (err) {
        console.error("Failed to fetch doctor", err);
      }
      setLoading(false);
    };
    fetchDoctor();
  }, [id]);

  if (loading) {
    return (
      <Layout title="Doctor Details">
        <div className="loading-spinner"><div className="spinner"></div></div>
      </Layout>
    );
  }

  if (!doctor) {
    return (
      <Layout title="Doctor Details">
        <div className="error-state">
          <h3>Doctor not found</h3>
          <button className="btn primary" onClick={() => navigate("/doctors")}>Back to Doctors</button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Doctor Details">
      <div className="card" style={{ maxWidth: "700px", margin: "0 auto" }}>
        <div className="profile-header" style={{ marginBottom: "24px" }}>
          <div className="profile-avatar">👨‍⚕️</div>
          <div className="profile-info">
            <h2>{doctor.name}</h2>
            <p>{doctor.specialization}</p>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          {doctor.hospital && (
            <div className="form-group">
              <label>Hospital</label>
              <div style={{ padding: "12px 0" }}>🏥 {doctor.hospital}</div>
            </div>
          )}
          {doctor.phone && (
            <div className="form-group">
              <label>Phone</label>
              <div style={{ padding: "12px 0" }}>📞 {doctor.phone}</div>
            </div>
          )}
          {doctor.email && (
            <div className="form-group">
              <label>Email</label>
              <div style={{ padding: "12px 0" }}>✉️ {doctor.email}</div>
            </div>
          )}
          {doctor.address && (
            <div className="form-group">
              <label>Address</label>
              <div style={{ padding: "12px 0" }}>📍 {doctor.address}</div>
            </div>
          )}
        </div>

        {doctor.notes && (
          <div className="form-group">
            <label>Notes</label>
            <div style={{ padding: "12px 0", color: "var(--text-light)" }}>{doctor.notes}</div>
          </div>
        )}

        <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
          <button className="btn primary" onClick={() => navigate(`/add-consultation/${doctor._id}`)}>
            Add Consultation
          </button>
          <button className="btn secondary" onClick={() => navigate("/doctors")}>
            Back to Doctors
          </button>
        </div>
      </div>
    </Layout>
  );
}