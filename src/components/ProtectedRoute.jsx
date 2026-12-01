import { Navigate, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user } = useApp();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (adminOnly && user.role !== "admin") {
    return (
      <div className="container page-section">
        <div className="empty-state">
          <h2>Admin access only</h2>
          <p>This account does not have permission to open the dashboard.</p>
        </div>
      </div>
    );
  }

  return children;
}
