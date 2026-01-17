import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Public pages
import Home from "../pages/public/Home"; 
// Admin pages
import AdminLogin from "../pages/admin/Login/Login";
import Dashboard from "../pages/admin/Dashboard";
import Settings from "../pages/admin/Settings";
import PublicRoute from "../routes/PublicRoute";

// Components
import Sidebar from "../components/admin/sidebar/Sidebar.jsx";
import StaffPage from "../pages/admin/staff/StaffPage.jsx";

// Simple auth check
const isAdminAuthenticated = () => !!localStorage.getItem("token");

// Private route wrapper for admin
const AdminRoute = ({ children }) => {
  return isAdminAuthenticated() ? children : <Navigate to="/admin/login" />;
};

// Optional: Admin layout to avoid repetition
const AdminLayout = ({ children }) => (
  <div style={{ display: "flex" }}>
    <Sidebar />
    <div style={{ flex: 1, padding: "20px" }}>{children}</div>
  </div>
);

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        {/* Public Routes - wrapped in PublicRoute */}
        <Route
          path="/"
          element={
            <PublicRoute>
              <Home />
            </PublicRoute>
          }
        />

        {/* Admin Login - wrapped in PublicRoute */}
        <Route
          path="/admin/login"
          element={
            <PublicRoute>
              <AdminLogin />
            </PublicRoute>
          }
        />

        {/* Protected Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <AdminLayout>
                <Dashboard />
              </AdminLayout>
            </AdminRoute>
          }
        />
        <Route
          path="/admin/staff"
          element={
            <AdminRoute>
              <AdminLayout>
                <StaffPage />
              </AdminLayout>
            </AdminRoute>
          }
        />
        <Route
          path="/admin/settings"
          element={
            <AdminRoute>
              <AdminLayout>
                <Settings />
              </AdminLayout>
            </AdminRoute>
          }
        />

        {/* Redirect unknown routes to home */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;