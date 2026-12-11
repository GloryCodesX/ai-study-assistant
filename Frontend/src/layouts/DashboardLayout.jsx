
import { Navigate, Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../hooks/useAuth";

// layout/DashboardLayout.jsx
function DashboardLayout() {
  const { token }= useAuth();
  if (!token){
    return < Navigate to ="/login" replace />;
  }
  return (
    <div className="layout">
      <Sidebar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;
