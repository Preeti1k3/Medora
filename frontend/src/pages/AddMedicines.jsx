import Layout from "../components/Layout";
import { useMedicines } from "../context/MedicinesContext";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { medicineAPI } from "../services/api";

export default function AddMedicines() {
  const { addMedicine, updateMedicine } = useMedicines();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get("id");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "", dosage: "", frequency: "Once daily",
    morning: false, afternoon: false, evening: false, night: false,
    beforeFood: true, afterFood: false,
    startDate: new Date().toISOString().split("T")[0],
    endDate: "", instructions: "", colorTag: "#0ea5e9",
    status: "Active", notes: "",
  });

  useEffect(() => {
    if (editId) {
      const fetchMedicine = async () => {
        try {
          const res = await medicineAPI.getById(editId);
          const med = res.data;
          setForm({
            name: med.name || "",
            dosage: med.dosage || "",
            frequency: med.frequency || "Once daily",
            morning: med.morning || false,
            afternoon: med.afternoon || false,
            evening: med.evening || false,
            night: med.night || false,
            beforeFood: med.beforeFood !== undefined ? med.beforeFood : true,
            afterFood: med.afterFood || false,
            startDate: med.startDate ? med.startDate.split("T")[0] : "",
            endDate: med.endDate ? med.endDate.split("T")[0] : "",
            instructions: med.instructions || "",
            colorTag: med.colorTag || "#0ea5e9",
            status: med.status || "Active",
            notes: med.notes || "",
          });
        } catch (err) {
          console.error("Failed to fetch medicine", err);
        }
      };
      fetchMedicine();
    }
  }, [editId]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const toggleTime = (time) => {
    setForm({ ...form, [time]: !form[time] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.dosage || !form.startDate) {
      setError("Name, dosage, and start date are required");
      return;
    }
    if (!form.morning && !form.afternoon && !form.evening && !form.night) {
      setError("Select at least one time (morning/afternoon/evening/night)");
      return;
    }
    setLoading(true);
    setError("");

    let result;
    if (editId) {
      result = await updateMedicine(editId, form);
    } else {
      result = await addMedicine(form);
    }

    setLoading(false);
    if (result.success) {
      navigate("/medicines");
    } else {
      setError(result.message);
    }
  };

  const colors = ["#0ea5e9", "#8b5cf6", "#10b981", "#f59e0b", "#ef4444", "#ec4899"];

  return (
    <Layout title={editId ? "Edit Medicine" : "Add Medicine"}>
      <div className="card" style={{ maxWidth: "700px", margin: "0 auto" }}>
        <h2 style={{ marginBottom: "24px" }}>{editId ? "✏️ Edit Medicine" : "💊 New Medicine"}</h2>

        {error && (
          <div style={{ color: "var(--danger)", marginBottom: "16px", fontSize: "14px" }}>{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Name *</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Medicine name" />
            </div>
            <div className="form-group">
              <label>Dosage *</label>
              <input name="dosage" value={form.dosage} onChange={handleChange} placeholder="e.g., 500mg" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Frequency</label>
              <select name="frequency" value={form.frequency} onChange={handleChange}>
                <option>Once daily</option>
                <option>Twice daily</option>
                <option>Thrice daily</option>
                <option>As needed</option>
              </select>
            </div>
            <div className="form-group">
              <label>Color Tag</label>
              <div style={{ display: "flex", gap: "8px", padding: "8px 0" }}>
                {colors.map((c) => (
                  <div
                    key={c}
                    onClick={() => setForm({ ...form, colorTag: c })}
                    style={{
                      width: "32px", height: "32px", borderRadius: "50%",
                      background: c, cursor: "pointer",
                      border: form.colorTag === c ? "3px solid var(--text)" : "3px solid transparent",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="form-group">
            <label>Time of Day</label>
            <div className="toggle-group">
              {["morning", "afternoon", "evening", "night"].map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`toggle-btn ${form[t] ? "active" : ""}`}
                  onClick={() => toggleTime(t)}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Before/After Food</label>
              <div className="toggle-group">
                <button
                  type="button"
                  className={`toggle-btn ${form.beforeFood ? "active" : ""}`}
                  onClick={() => setForm({ ...form, beforeFood: true, afterFood: false })}
                >
                  Before Food
                </button>
                <button
                  type="button"
                  className={`toggle-btn ${form.afterFood ? "active" : ""}`}
                  onClick={() => setForm({ ...form, afterFood: true, beforeFood: false })}
                >
                  After Food
                </button>
              </div>
            </div>
            <div className="form-group">
              <label>Status</label>
              <select name="status" value={form.status} onChange={handleChange}>
                <option>Active</option>
                <option>Completed</option>
                <option>Expired</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Start Date *</label>
              <input name="startDate" type="date" value={form.startDate} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input name="endDate" type="date" value={form.endDate} onChange={handleChange} />
            </div>
          </div>

          <div className="form-group">
            <label>Instructions</label>
            <textarea name="instructions" value={form.instructions} onChange={handleChange} placeholder="How to take this medicine..." />
          </div>

          <div className="form-group">
            <label>Notes</label>
            <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Additional notes..." />
          </div>

          <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
            <button type="submit" className="btn primary" disabled={loading}>
              {loading ? "Saving..." : editId ? "Update Medicine" : "Save Medicine"}
            </button>
            <button type="button" className="btn secondary" onClick={() => navigate("/medicines")}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
}