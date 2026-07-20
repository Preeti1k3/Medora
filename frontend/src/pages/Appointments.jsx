import Layout from "../components/Layout";
import { useAppointments } from "../context/AppointmentsContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Appointments() {
  const { appointments, loading, updateAppointment, deleteAppointment } = useAppointments();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const appts = appointments?.appointments || [];
  const filteredAppts = appts.filter((a) => {
    const matchesSearch = a.doctorName?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = !status || a.status === status;
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = async (id, newStatus) => {
    await updateAppointment(id, { status: newStatus });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this appointment?")) {
      await deleteAppointment(id);
    }
  };

  return (
    <Layout title="Appointments">
      <div className="page-header">
        <div className="search-bar">
          <input
            placeholder="Search appointments..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="page-actions">
          <div className="filters" style={{ margin: 0 }}>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All Status</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Completed">Completed</option>
              <option value="Missed">Missed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading-spinner"><div className="spinner"></div></div>
      ) : filteredAppts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📅</div>
          <h3>No appointments found</h3>
          <p>Schedule your first appointment</p>
          <button className="btn primary" onClick={() => navigate("/doctors")}>
            Go to Doctors
          </button>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Doctor</th>
                <th>Date</th>
                <th>Time</th>
                <th>Purpose</th>
                <th>Location</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppts.map((apt) => (
                <tr key={apt._id}>
                  <td><strong>{apt.doctorName}</strong></td>
                  <td>{new Date(apt.date).toLocaleDateString()}</td>
                  <td>{apt.time}</td>
                  <td>{apt.purpose || "-"}</td>
                  <td>{apt.location || "-"}</td>
                  <td>
                    <select
                      value={apt.status}
                      onChange={(e) => handleStatusChange(apt._id, e.target.value)}
                      className={`badge ${apt.status?.toLowerCase()}`}
                      style={{ border: "none", cursor: "pointer", padding: "4px 8px" }}
                    >
                      <option value="Upcoming">Upcoming</option>
                      <option value="Completed">Completed</option>
                      <option value="Missed">Missed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: "6px" }}>
                      <button className="btn small danger" onClick={() => handleDelete(apt._id)}>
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