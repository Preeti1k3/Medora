import { createContext, useContext, useState, useEffect } from "react";
import { doctorAPI } from "../services/api";
import { useAuth } from "./AuthContext";

const DoctorsContext = createContext();

export function DoctorsProvider({ children }) {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const fetchDoctors = async (params = {}) => {
    setLoading(true);
    try {
      const res = await doctorAPI.getAll(params);
      setDoctors(res.data.doctors);
    } catch (err) {
      console.error("Failed to fetch doctors", err);
    }
    setLoading(false);
  };

  const addDoctor = async (data) => {
    try {
      const res = await doctorAPI.create(data);
      await fetchDoctors();
      return { success: true, data: res.data };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Failed to add doctor" };
    }
  };

  const updateDoctor = async (id, data) => {
    try {
      const res = await doctorAPI.update(id, data);
      await fetchDoctors();
      return { success: true, data: res.data };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Failed to update doctor" };
    }
  };

  const deleteDoctor = async (id) => {
    try {
      await doctorAPI.delete(id);
      await fetchDoctors();
      return { success: true };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Failed to delete doctor" };
    }
  };

  useEffect(() => {
    if (user) {
      fetchDoctors();
    }
  }, [user]);

  return (
    <DoctorsContext.Provider
      value={{
        doctors,
        loading,
        fetchDoctors,
        addDoctor,
        updateDoctor,
        deleteDoctor,
      }}
    >
      {children}
    </DoctorsContext.Provider>
  );
}

export function useDoctors() {
  return useContext(DoctorsContext);
}