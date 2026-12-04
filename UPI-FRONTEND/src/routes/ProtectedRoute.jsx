import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

// Wraps pages that require the user to be logged in
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-lighter dark:bg-surface-darker">
        <div className="w-8 h-8 border-2 border-signal-500/30 border-t-signal-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
