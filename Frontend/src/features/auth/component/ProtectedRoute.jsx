import { Navigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <h1>Checking session...</h1>;
  }

  if (!loading && !user) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default ProtectedRoute;
