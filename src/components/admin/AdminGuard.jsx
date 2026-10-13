import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/lib/AuthContext";

const ALLOWED = ["admin", "editor"];

// Sits inside ProtectedRoute (which sends signed-out visitors to login).
// Signed-in users without the editor/admin role are sent to the home page.
export default function AdminGuard() {
  const { user } = useAuth();
  if (!user || !ALLOWED.includes(user.role)) return <Navigate to="/" replace />;
  return <Outlet />;
}