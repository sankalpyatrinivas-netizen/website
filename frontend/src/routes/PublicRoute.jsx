import React from "react";
import { Navigate } from "react-router-dom";

const isAdminAuthenticated = () => !!localStorage.getItem("token");

const PublicRoute = ({ children }) => {
  return isAdminAuthenticated() ? <Navigate to="/admin/dashboard" /> : children;
};

export default PublicRoute;