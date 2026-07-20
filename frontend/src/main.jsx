import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { DoctorsProvider } from "./context/DoctorsContext";
import { MedicinesProvider } from "./context/MedicinesContext";
import { AppointmentsProvider } from "./context/AppointmentsContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <DoctorsProvider>
      <MedicinesProvider>
        <AppointmentsProvider>
          <App />
        </AppointmentsProvider>
      </MedicinesProvider>
    </DoctorsProvider>
  </AuthProvider>
);