import Layout from "../components/Layout";
import { useDoctors } from "../context/DoctorsContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function AddDoctor() {
  const { addDoctor } = useDoctors();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", specialization: "", hospital: "",
    phone: "", email: "", address: "", notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.specialization) {
      setError("Name and specialization are required");
      return;
    }
    setLoading(true);
    setError("");
    const result = await addDoctor(form);
    setLoading(false);
    if (result.success) {
      navigate("/doctors");
    } else {
      setError(result.message);
    }
  };

  return (
    <Layout title="Add Doctor">
      <div className="card" style={{ maxWidth: "600px", margin: "0 auto" }}>
        <h2 style={{ marginBottom: "24px" }}>👨‍⚕️ New Doctor</h2>

        {error && (
          <div style={{ color: "var(--danger)", marginBottom: "16px", fontSize: "14px" }}>{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Name *</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Dr. Name" />
            </div>
            <div className="form-group">
              <label>Specialization *</label>
              <input name="specialization" value={form.specialization} onChange={handleChange} placeholder="Cardiologist" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Hospital</label>
              <input name="hospital" value={form.hospital} onChange={handleChange} placeholder="Hospital name" />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone number" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email address" />
            </div>
            <div className="form-group">
              <label>Address</label>
              <input name="address" value={form.address} onChange={handleChange} placeholder="Clinic address" />
            </div>
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Any notes about this doctor..." />
          </div>

          <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
            <button type="submit" className="btn primary" disabled={loading}>
              {loading ? "Saving..." : "Save Doctor"}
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