import Layout from "../components/Layout";
import { useDoctors } from "../context/DoctorsContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Doctors() {
  const { doctors, loading, deleteDoctor } = useDoctors();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [specialization, setSpecialization] = useState("");

  const filteredDoctors = (doctors || []).filter((d) => {
    const matchesSearch = d.name?.toLowerCase().includes(search.toLowerCase());
    const matchesSpec = !specialization || d.specialization === specialization;
    return matchesSearch && matchesSpec;
  });

  const specializations = [...new Set((doctors || []).map((d) => d.specialization))];

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (window.confirm("Delete this doctor?")) {
      await deleteDoctor(id);
    }
  };

  return (
    <Layout title="Doctors">
      <div className="page-header">
        <div className="search-bar">
          <input
            placeholder="Search doctors..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="page-actions">
          <div className="filters" style={{ margin: 0 }}>
            <select value={specialization} onChange={(e) => setSpecialization(e.target.value)}>
              <option value="">All Specialties</option>
              {specializations.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <button className="btn primary" onClick={() => navigate("/add-doctor")}>
            + Add Doctor
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading-spinner"><div className="spinner"></div></div>
      ) : filteredDoctors.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">👨‍⚕️</div>
          <h3>No doctors found</h3>
          <p>Add your first doctor to get started</p>
          <button className="btn primary" onClick={() => navigate("/add-doctor")}>
            Add Doctor
          </button>
        </div>
      ) : (
        <div className="grid">
          {filteredDoctors.map((doctor) => (
            <div
              key={doctor._id}
              className="card"
              style={{ cursor: "pointer" }}
              onClick={() => navigate(`/doctor/${doctor._id}`)}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "16px" }}>
                <div
                  style={{
                    width: "60px", height: "60px", borderRadius: "50%",
                    background: "linear-gradient(135deg, #0ea5e9, #8b5cf6)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "24px", color: "white",
                  }}
                >
                  👨‍⚕️
                </div>
                <div>
                  <h3 style={{ fontSize: "18px" }}>{doctor.name}</h3>
                  <p style={{ color: "var(--text-light)", fontSize: "14px" }}>{doctor.specialization}</p>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "14px", color: "var(--text-light)" }}>
                {doctor.hospital && <div>🏥 {doctor.hospital}</div>}
                {doctor.phone && <div>📞 {doctor.phone}</div>}
                {doctor.email && <div>✉️ {doctor.email}</div>}
              </div>

              <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
                <button
                  className="btn small secondary"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/doctor/${doctor._id}`);
                  }}
                >
                  View
                </button>
                <button
                  className="btn small danger"
                  onClick={(e) => handleDelete(doctor._id, e)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
}