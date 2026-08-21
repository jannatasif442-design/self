import { Navigate } from "react-router";

function AdminProtected({ children }) {
  const isAdmin = localStorage.getItem("sbj-admin") === "true";

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

export default AdminProtected;