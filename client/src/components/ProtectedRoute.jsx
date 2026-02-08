// ProtectedRoute.jsx
import { useAuth } from "../contexts/AuthContext";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const { access }=useAuth();

  if(!access) return <Navigate to="/auth" replace/>

  return children;
}