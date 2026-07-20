import Layout from "../components/Layout";
import { useDoctors } from "../context/DoctorsContext";
import { useMedicines } from "../context/MedicinesContext";
import { useAppointments } from "../context/AppointmentsContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const { doctors } = useDoctors();
  const { todayMedicines, fetchTodayMedicines, logDose } = useMedicines();
  const { todayAppointments, fetchTodayAppointments } = useAppointments();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchTodayMedicines(), fetchTodayAppointments()]).finally(() =>
      setLoading(false)
    );
  }, []);

  const totalDoctors = doctors?.length || 0;
  const activeMedicines = todayMedicines?.length || 0;
  const todayAppts = todayAppointments?.length || 0;

  const completedDoses =
    todayMedicines?.reduce((sum, med) => {
      const log = med.todayLog;
      if (!log) return sum;

      let count = 0;
      if (med.morning && log.morning) count++;
      if (med.afternoon && log.afternoon) count++;
      if (med.evening && log.evening) count++;
      if (med.night && log.night) count++;

      return sum + count;
    }, 0) || 0;

  const totalDoses =
    todayMedicines?.reduce((sum, med) => {
      let count = 0;

      if (med.morning) count++;
      if (med.afternoon) count++;
      if (med.evening) count++;
      if (med.night) count++;

      return sum + count;
    }, 0) || 0;

  const progress =
    totalDoses > 0
      ? Math.round((completedDoses / totalDoses) * 100)
      : 0;

  const getScheduleItems = () => {
    const items = [];

    todayMedicines?.forEach((med) => {
      if (med.morning)
        items.push({
          time: "8:00 AM",
          name: med.name,
          color: med.colorTag,
          timeKey: "morning",
          id: med._id,
        });

      if (med.afternoon)
        items.push({
          time: "2:00 PM",
          name: med.name,
          color: med.colorTag,
          timeKey: "afternoon",
          id: med._id,
        });

      if (med.evening)
        items.push({
          time: "6:00 PM",
          name: med.name,
          color: med.colorTag,
          timeKey: "evening",
          id: med._id,
        });

      if (med.night)
        items.push({
          time: "9:00 PM",
          name: med.name,
          color: med.colorTag,
          timeKey: "night",
          id: med._id,
        });
    });

    return items.sort((a, b) => {
      const times = {
        "8:00 AM": 1,
        "2:00 PM": 2,
        "6:00 PM": 3,
        "9:00 PM": 4,
      };

      return times[a.time] - times[b.time];
    });
  };

  const scheduleItems = getScheduleItems();

  return (
    <Layout title="Dashboard">
      {/* Welcome Card */}
      <div className="welcome-card">
        <h1>👋 Welcome Back, {user?.name?.split(" ")[0] || "User"}</h1>
        <p>Manage doctors, medicines and appointments from one place.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid-4" style={{ marginBottom: "24px" }}>
        <div className="stat-card">
          <div
            className="stat-icon"
            style={{ background: "#dbeafe", color: "#2563eb" }}
          >
            👨‍⚕️
          </div>
          <div className="stat-value">{totalDoctors}</div>
          <div className="stat-label">Total Doctors</div>
        </div>

        <div className="stat-card">
          <div
            className="stat-icon"
            style={{ background: "#d1fae5", color: "#059669" }}
          >
            💊
          </div>
          <div className="stat-value">{activeMedicines}</div>
          <div className="stat-label">Active Medications</div>
        </div>

        <div className="stat-card">
          <div
            className="stat-icon"
            style={{ background: "#fef3c7", color: "#d97706" }}
          >
            📅
          </div>
          <div className="stat-value">{todayAppts}</div>
          <div className="stat-label">Today's Appointments</div>
        </div>
      </div>

      <div className="grid-2">
        {/* Today's Schedule */}
        <div className="card">
          <h2 className="section-title">📋 Today's Schedule</h2>

          {loading ? (
            <div className="loading-spinner">
              <div className="spinner"></div>
            </div>
          ) : scheduleItems.length === 0 ? (
            <div className="empty-state" style={{ padding: "30px" }}>
              <div className="empty-icon">✅</div>
              <h3>No medications scheduled</h3>
              <p>Add medications to see your daily schedule</p>

              <button
                className="btn primary"
                onClick={() => navigate("/add-medicine")}
              >
                Add Medication
              </button>
            </div>
          ) : (
            <>
              {scheduleItems.map((item, idx) => {
                const isCompleted = todayMedicines
                  ?.find((m) => m._id === item.id)
                  ?.todayLog?.[item.timeKey];

                return (
                  <div
                    key={idx}
                    className={`schedule-item ${
                      isCompleted ? "completed" : ""
                    }`}
                  >
                    <div className="schedule-time">{item.time}</div>

                    <div
                      className="schedule-color"
                      style={{ background: item.color }}
                    ></div>

                    <div className="schedule-name">{item.name}</div>

                    {!isCompleted ? (
                      <button
                        className="btn small success"
                        onClick={async () => {
                          await logDose(item.id, item.timeKey);
                        }}
                      >
                        ✓ Take
                      </button>
                    ) : (
                      <span style={{ color: "var(--success)" }}>✓ Done</span>
                    )}
                  </div>
                );
              })}

              <div style={{ marginTop: "16px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "8px",
                    fontSize: "14px",
                  }}
                >
                  <span>Progress</span>
                  <span>
                    {completedDoses}/{totalDoses} doses
                  </span>
                </div>

                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Today's Appointments */}
        <div className="card">
          <h2 className="section-title">📅 Today's Appointments</h2>

          {loading ? (
            <div className="loading-spinner">
              <div className="spinner"></div>
            </div>
          ) : todayAppts === 0 ? (
            <div className="empty-state" style={{ padding: "30px" }}>
              <div className="empty-icon">📅</div>
              <h3>No appointments today</h3>
              <p>Schedule an appointment to see it here</p>

              <button
                className="btn primary"
                onClick={() => navigate("/appointments")}
              >
                View Appointments
              </button>
            </div>
          ) : (
            todayAppointments?.map((apt) => (
              <div key={apt._id} className="schedule-item">
                <div className="schedule-time">{apt.time}</div>

                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600 }}>{apt.doctorName}</div>

                  <div
                    style={{
                      fontSize: "13px",
                      color: "var(--text-light)",
                    }}
                  >
                    {apt.purpose || "Checkup"}
                  </div>
                </div>

                <span className={`badge ${apt.status?.toLowerCase()}`}>
                  {apt.status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ marginTop: "24px" }}>
        <h2 className="section-title">⚡ Quick Actions</h2>

        <div className="quick-actions">
          <button
            className="quick-action-btn"
            onClick={() => navigate("/add-doctor")}
          >
            <span className="qa-icon">👨‍⚕️</span>
            Add Doctor
          </button>

          <button
            className="quick-action-btn"
            onClick={() => navigate("/add-medicine")}
          >
            <span className="qa-icon">💊</span>
            Add Medicine
          </button>

          <button
            className="quick-action-btn"
            onClick={() => navigate("/appointments")}
          >
            <span className="qa-icon">📅</span>
            Schedule Appointment
          </button>

          <button
            className="quick-action-btn"
            onClick={() => navigate("/medicines")}
          >
            <span className="qa-icon">📋</span>
            View Medicines
          </button>
        </div>
      </div>
    </Layout>
  );
}