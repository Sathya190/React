import React from "react";
import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../utils/storage";

export default function ProtectedRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/login" replace />;
}