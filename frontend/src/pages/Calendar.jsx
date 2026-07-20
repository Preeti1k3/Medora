import Layout from "../components/Layout";
import { useMedicines } from "../context/MedicinesContext";
import { useAppointments } from "../context/AppointmentsContext";
import { useState, useEffect } from "react";

export default function Calendar() {
  const { medicines } = useMedicines();
  const { appointments } = useAppointments();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [events, setEvents] = useState([]);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date().toDateString();

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const meds = medicines?.medicines || [];
  const appts = appointments?.appointments || [];

  const getEventsForDate = (day) => {
    const dateStr = new Date(year, month, day).toISOString().split("T")[0];
    const dateEvents = [];

    meds.forEach((med) => {
      const start = med.startDate?.split("T")[0];
      const end = med.endDate?.split("T")[0];
      if (start <= dateStr && (!end || end >= dateStr) && med.status === "Active") {
        dateEvents.push({ type: "medication", title: `💊 ${med.name}`, color: med.colorTag });
      }
    });

    appts.forEach((apt) => {
      const aptDate = new Date(apt.date).toISOString().split("T")[0];
      if (aptDate === dateStr) {
        dateEvents.push({ type: "appointment", title: `📅 ${apt.doctorName}`, color: "#8b5cf6" });
      }
    });

    return dateEvents;
  };

  const handleDayClick = (day) => {
    setSelectedDate(day);
    setEvents(getEventsForDate(day));
  };

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  return (
    <Layout title="Calendar">
      <div className="grid-2">
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
            <button className="btn small secondary" onClick={prevMonth}>←</button>
            <h2 style={{ fontSize: "20px" }}>{monthNames[month]} {year}</h2>
            <button className="btn small secondary" onClick={nextMonth}>→</button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "4px", marginBottom: "8px" }}>
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d} style={{ textAlign: "center", fontSize: "12px", fontWeight: 600, color: "var(--text-light)", padding: "8px 0" }}>
                {d}
              </div>
            ))}
          </div>

          <div className="calendar-grid">
            {days.map((day, idx) => {
              if (day === null) return <div key={idx} />;
              const dateStr = new Date(year, month, day).toDateString();
              const isToday = dateStr === today;
              const hasEvents = getEventsForDate(day).length > 0;
              const isSelected = selectedDate === day;

              return (
                <div
                  key={idx}
                  className={`calendar-day ${isToday ? "today" : ""} ${hasEvents ? "has-event" : ""}`}
                  style={{
                    background: isSelected ? "var(--primary)" : isToday ? "var(--primary)" : undefined,
                    color: isSelected || isToday ? "white" : undefined,
                  }}
                  onClick={() => handleDayClick(day)}
                >
                  {day}
                  {hasEvents && !isToday && <div className="event-dot" />}
                </div>
              );
            })}
          </div>
        </div>

        <div className="card">
          <h2 style={{ fontSize: "20px", marginBottom: "20px" }}>
            {selectedDate ? `Events for ${monthNames[month]} ${selectedDate}` : "Select a date"}
          </h2>

          {events.length === 0 ? (
            <div className="empty-state" style={{ padding: "30px" }}>
              <div className="empty-icon">📅</div>
              <h3>No events</h3>
              <p>No medications or appointments on this day</p>
            </div>
          ) : (
            events.map((event, idx) => (
              <div key={idx} className="schedule-item">
                <div className="schedule-color" style={{ background: event.color }}></div>
                <div className="schedule-name">{event.title}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}