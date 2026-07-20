import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";

import Doctors from "./pages/Doctors";
import AddDoctor from "./pages/AddDoctor";
import DoctorDetails from "./pages/DoctorDetails";

import Medicines from "./pages/Medicines";
import AddMedicines from "./pages/AddMedicines";

import Appointments from "./pages/Appointments";
import AddConsultation from "./pages/AddConsultation";

import Calendar from "./pages/Calendar";
import Reports from "./pages/Reports";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Notifications from "./pages/Notifications";

import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Doctors */}
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/add-doctor" element={<AddDoctor />} />
        <Route path="/doctor/:id" element={<DoctorDetails />} />

        {/* Medicines */}
        <Route path="/medicines" element={<Medicines />} />
        <Route path="/add-medicine" element={<AddMedicines />} />

        {/* Appointments */}
        <Route path="/appointments" element={<Appointments />} />
        <Route path="/add-consultation/:doctorId" element={<AddConsultation />} />

        {/* Other Pages */}
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/notifications" element={<Notifications />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;