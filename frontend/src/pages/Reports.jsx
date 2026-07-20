import Layout from "../components/Layout";
import { useMedicines } from "../context/MedicinesContext";
import { useAppointments } from "../context/AppointmentsContext";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";

export default function Reports() {
  const { medicines } = useMedicines();
  const { appointments } = useAppointments();

  const meds = medicines?.medicines || [];
  const appts = appointments?.appointments || [];

  // Medication adherence
  const activeMeds = meds.filter((m) => m.status === "Active");
  let totalDoses = 0;
  let takenDoses = 0;

  activeMeds.forEach((med) => {
    med.logs?.forEach((log) => {
      if (log.morning) takenDoses++;
      if (log.afternoon) takenDoses++;
      if (log.evening) takenDoses++;
      if (log.night) takenDoses++;
    });
    if (med.morning) totalDoses++;
    if (med.afternoon) totalDoses++;
    if (med.evening) totalDoses++;
    if (med.night) totalDoses++;
  });

  const adherenceRate = totalDoses > 0 ? Math.round((takenDoses / totalDoses) * 100) : 0;

  // Appointment stats
  const completedAppts = appts.filter((a) => a.status === "Completed").length;
  const missedAppts = appts.filter((a) => a.status === "Missed").length;
  const upcomingAppts = appts.filter((a) => a.status === "Upcoming").length;

  // Monthly data (last 6 months)
  const getMonthlyData = () => {
    const data = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const month = d.toLocaleString("default", { month: "short" });
      const year = d.getFullYear();
      const monthApps = appts.filter((a) => {
        const aptDate = new Date(a.date);
        return aptDate.getMonth() === d.getMonth() && aptDate.getFullYear() === year;
      });
      data.push({
        name: `${month}`,
        appointments: monthApps.length,
        completed: monthApps.filter((a) => a.status === "Completed").length,
      });
    }
    return data;
  };

  const monthlyData = getMonthlyData();

  // Medication status distribution
  const statusData = [
    { name: "Active", value: meds.filter((m) => m.status === "Active").length },
    { name: "Completed", value: meds.filter((m) => m.status === "Completed").length },
    { name: "Expired", value: meds.filter((m) => m.status === "Expired").length },
  ].filter((d) => d.value > 0);

  const COLORS = ["#10b981", "#3b82f6", "#f59e0b"];

  return (
    <Layout title="Reports">
      {/* Stats Cards */}
      <div className="grid-4" style={{ marginBottom: "24px" }}>
        <div className="stat-card">
          <div className="stat-value" style={{ color: "var(--success)" }}>{adherenceRate}%</div>
          <div className="stat-label">Medication Adherence</div>
          <div className="progress-bar" style={{ marginTop: "12px" }}>
            <div className="progress-fill" style={{ width: `${adherenceRate}%` }}></div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-value" style={{ color: "var(--danger)" }}>{missedAppts}</div>
          <div className="stat-label">Missed Appointments</div>
        </div>

        <div className="stat-card">
          <div className="stat-value">{completedAppts}</div>
          <div className="stat-label">Completed Appointments</div>
        </div>

        <div className="stat-card">
          <div className="stat-value">{upcomingAppts}</div>
          <div className="stat-label">Upcoming Appointments</div>
        </div>
      </div>

      <div className="grid-2">
        {/* Medication Status Distribution */}
        <div className="chart-container">
          <h3>📊 Medication Status</h3>
          {statusData.length === 0 ? (
            <div className="empty-state" style={{ padding: "20px" }}>
              <p>No medication data available</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Monthly Appointments */}
        <div className="chart-container">
          <h3>📈 Monthly Appointments</h3>
          {monthlyData.every((d) => d.appointments === 0) ? (
            <div className="empty-state" style={{ padding: "20px" }}>
              <p>No appointment data available</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" stroke="var(--text-light)" />
                <YAxis stroke="var(--text-light)" />
                <Tooltip />
                <Bar dataKey="appointments" fill="#0ea5e9" name="Total" radius={[6, 6, 0, 0]} />
                <Bar dataKey="completed" fill="#10b981" name="Completed" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Adherence Trend */}
      <div className="chart-container" style={{ marginTop: "24px" }}>
        <h3>📉 Medication Adherence Trend</h3>
        {adherenceRate === 0 ? (
          <div className="empty-state" style={{ padding: "20px" }}>
            <p>Start tracking medications to see adherence trends</p>
          </div>
        ) : (
          <div style={{ display: "flex", gap: "24px", alignItems: "center", flexWrap: "wrap" }}>
            <div style={{ fontSize: "48px", fontWeight: "700", color: adherenceRate >= 80 ? "var(--success)" : adherenceRate >= 50 ? "var(--warning)" : "var(--danger)" }}>
              {adherenceRate}%
            </div>
            <div>
              <p style={{ color: "var(--text-light)" }}>{takenDoses} of {totalDoses} doses taken</p>
              <p style={{ color: "var(--text-light)" }}>Missed: {totalDoses - takenDoses} doses</p>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}