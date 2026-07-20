import Layout from "../components/Layout";
import { useMedicines } from "../context/MedicinesContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Medicines() {
  const { medicines, loading, deleteMedicine, takeDose, missDose } = useMedicines();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [actionId, setActionId] = useState(null);

  const meds = medicines?.medicines || [];
  const filteredMeds = meds.filter((m) => {
    const matchesSearch = m.name?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !status || m.status === status;
    return matchesSearch && matchesStatus;
  });

  const handleDelete = async (id) => {
    if (window.confirm("Delete this medicine?")) {
      await deleteMedicine(id);
    }
  };

  const handleTakeDose = async (id) => {
    setActionId(id);
    await takeDose(id);
    setActionId(null);
  };

  const handleMissDose = async (id) => {
    setActionId(id);
    await missDose(id);
    setActionId(null);
  };

  return (
    <Layout title="Medicines">
      <div className="page-header">
        <div className="search-bar">
          <input
            placeholder="Search medicines..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="page-actions">
          <div className="filters" style={{ margin: 0 }}>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
              <option value="Expired">Expired</option>
            </select>
          </div>
          <button className="btn primary" onClick={() => navigate("/add-medicine")}>
            + Add Medicine
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading-spinner"><div className="spinner"></div></div>
      ) : filteredMeds.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">💊</div>
          <h3>No medicines found</h3>
          <p>Add your first medication</p>
          <button className="btn primary" onClick={() => navigate("/add-medicine")}>
            Add Medicine
          </button>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Dosage</th>
                <th>Frequency</th>
                <th>Schedule</th>
                <th>Counter</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredMeds.map((med) => (
                <tr key={med._id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: med.colorTag }}></div>
                      <strong>{med.name}</strong>
                    </div>
                  </td>
                  <td>{med.dosage}</td>
                  <td>{med.frequency}</td>
                  <td>
                    {["morning", "afternoon", "evening", "night"]
                      .filter((t) => med[t])
                      .map((t) => (
                        <span key={t} className="badge active" style={{ marginRight: "4px", fontSize: "11px" }}>
                          {t.charAt(0).toUpperCase() + t.slice(1)}
                        </span>
                      ))}
                  </td>
                  <td>
                    <div className="dose-counter">
                      <div className="dose-row">
                        <span className="dose-taken">{med.takenCount || 0}</span>
                        <span className="dose-label taken">Taken</span>
                      </div>
                      <div className="dose-row">
                        <span className="dose-missed">{med.missedCount || 0}</span>
                        <span className="dose-label missed">Missed</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${med.status?.toLowerCase()}`}>{med.status}</span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                      <button
                        className="btn small success"
                        onClick={() => handleTakeDose(med._id)}
                        disabled={actionId === med._id}
                      >
                        {actionId === med._id ? "..." : "Take"}
                      </button>
                      <button
                        className="btn small danger"
                        onClick={() => handleMissDose(med._id)}
                        disabled={actionId === med._id}
                      >
                        {actionId === med._id ? "..." : "Not Taken"}
                      </button>
                      <button className="btn small secondary" onClick={() => navigate(`/add-medicine?id=${med._id}`)}>
                        Edit
                      </button>
                      <button className="btn small danger" onClick={() => handleDelete(med._id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Layout>
  );
}