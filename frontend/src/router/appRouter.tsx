import { createBrowserRouter } from "react-router-dom";
import LandingPage from "../pages/LandingPage";
import LoginPage from "../pages/LoginPage";
import RegisterSelectionPage from "../pages/RegisterSelectionPage";
import PatientRegisterPage from "../pages/PatientRegisterPage";
import HospitalRegisterPage from "../pages/HospitalRegisterPage";
import InsuranceRegisterPage from "../pages/InsuranceRegisterPage";

import DashboardLayout from "../layouts/DashboardLayout";
import DashboardHome from "../pages/dashboard/DashboardHome";
import MedicalRecordsPage from "../pages/dashboard/MedicalRecordsPage";
import InsurancePage from "../pages/dashboard/InsurancePage";
import FamilyAccessPage from "../pages/dashboard/FamilyAccessPage";
import EmergencyQRPage from "../pages/dashboard/EmergencyQRPage";
import ActivityLogsPage from "../pages/dashboard/ActivityLogsPage";

export const appRouter = createBrowserRouter([
  { path: "/", element: <LandingPage /> },
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterSelectionPage /> },
  { path: "/register/patient", element: <PatientRegisterPage /> },
  { path: "/register/hospital", element: <HospitalRegisterPage /> },
  { path: "/register/insurance", element: <InsuranceRegisterPage /> },

  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      { path: "", element: <DashboardHome /> },
      { path: "records", element: <MedicalRecordsPage /> },
      { path: "insurance", element: <InsurancePage /> },
      { path: "family", element: <FamilyAccessPage /> },
      { path: "emergency", element: <EmergencyQRPage /> },
      { path: "logs", element: <ActivityLogsPage /> },
    ],
  },
]);
