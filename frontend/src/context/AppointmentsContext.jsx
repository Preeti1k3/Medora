import { createContext, useContext, useState, useEffect } from "react";
import { appointmentAPI } from "../services/api";
import { useAuth } from "./AuthContext";

const AppointmentsContext = createContext();

export function AppointmentsProvider({ children }) {
  const [appointments, setAppointments] = useState([]);
  const [todayAppointments, setTodayAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const fetchAppointments = async (params = {}) => {
    setLoading(true);
    try {
      const res = await appointmentAPI.getAll(params);
      setAppointments(res.data);
    } catch (err) {
      console.error("Failed to fetch appointments", err);
    }
    setLoading(false);
  };

  const fetchTodayAppointments = async () => {
    try {
      const res = await appointmentAPI.getToday();
      setTodayAppointments(res.data);
    } catch (err) {
      console.error("Failed to fetch today's appointments", err);
    }
  };

  const addAppointment = async (data) => {
    try {
      const res = await appointmentAPI.create(data);
      await fetchAppointments();
      return { success: true, data: res.data };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Failed to add appointment" };
    }
  };

  const updateAppointment = async (id, data) => {
    try {
      const res = await appointmentAPI.update(id, data);
      await fetchAppointments();
      return { success: true, data: res.data };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Failed to update appointment" };
    }
  };

  const deleteAppointment = async (id) => {
    try {
      await appointmentAPI.delete(id);
      await fetchAppointments();
      return { success: true };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Failed to delete appointment" };
    }
  };

  useEffect(() => {
    if (user) {
      fetchAppointments();
      fetchTodayAppointments();
    }
  }, [user]);

  return (
    <AppointmentsContext.Provider
      value={{
        appointments,
        todayAppointments,
        loading,
        fetchAppointments,
        fetchTodayAppointments,
        addAppointment,
        updateAppointment,
        deleteAppointment,
      }}
    >
      {children}
    </AppointmentsContext.Provider>
  );
}

export function useAppointments() {
  return useContext(AppointmentsContext);
}