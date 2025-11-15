import { Navigate } from "react-router-dom";
import { useAuth } from "../authProvider/AuthProvider";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return null;

  return user ? children : <Navigate to="/" />;
};

export default ProtectedRoute;
