import { Navigate } from "react-router-dom";
import CustomerDashboard from "../pages/CustomerDashboard";

export default function CustomerRoute() {
  if (!localStorage.getItem("token")) {
    return <Navigate to="/login" replace />;
  }

  return <CustomerDashboard />;
}

