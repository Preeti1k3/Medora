import { createContext, useContext, useState, useEffect } from "react";
import { medicineAPI } from "../services/api";
import { useAuth } from "./AuthContext";

const MedicinesContext = createContext();

export function MedicinesProvider({ children }) {
  const [medicines, setMedicines] = useState([]);
  const [todayMedicines, setTodayMedicines] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const fetchMedicines = async (params = {}) => {
    setLoading(true);
    try {
      const res = await medicineAPI.getAll(params);
      setMedicines(res.data);
    } catch (err) {
      console.error("Failed to fetch medicines", err);
    }
    setLoading(false);
  };

  const fetchTodayMedicines = async () => {
    try {
      const res = await medicineAPI.getToday();
      setTodayMedicines(res.data);
    } catch (err) {
      console.error("Failed to fetch today's medicines", err);
    }
  };

  const addMedicine = async (data) => {
    try {
      const res = await medicineAPI.create(data);
      await fetchMedicines();
      return { success: true, data: res.data };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Failed to add medicine" };
    }
  };

  const updateMedicine = async (id, data) => {
    try {
      const res = await medicineAPI.update(id, data);
      await fetchMedicines();
      return { success: true, data: res.data };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Failed to update medicine" };
    }
  };

  const deleteMedicine = async (id) => {
    try {
      await medicineAPI.delete(id);
      await fetchMedicines();
      return { success: true };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Failed to delete medicine" };
    }
  };

  const logDose = async (id, time) => {
    try {
      await medicineAPI.logDose(id, time);
      await fetchTodayMedicines();
      return { success: true };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Failed to log dose" };
    }
  };

  const takeDose = async (id) => {
    try {
      await medicineAPI.takeDose(id);
      await fetchMedicines();
      await fetchTodayMedicines();
      return { success: true };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Failed to take dose" };
    }
  };

  const missDose = async (id) => {
    try {
      await medicineAPI.missDose(id);
      await fetchMedicines();
      await fetchTodayMedicines();
      return { success: true };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Failed to mark dose as missed" };
    }
  };

  useEffect(() => {
    if (user) {
      fetchMedicines();
      fetchTodayMedicines();
    }
  }, [user]);

  return (
    <MedicinesContext.Provider
      value={{
        medicines,
        todayMedicines,
        loading,
        fetchMedicines,
        fetchTodayMedicines,
        addMedicine,
        updateMedicine,
        deleteMedicine,
        logDose,
        takeDose,
        missDose,
      }}
    >
      {children}
    </MedicinesContext.Provider>
  );
}

export function useMedicines() {
  return useContext(MedicinesContext);
}