import { Navigate } from "react-router-dom";
import useAuthStore from "../lib/store/authStore";

const ProtectedRoute = ({ children }) => {
  const isAuth = useAuthStore((s) => s.isAuthenticated);
  return isAuth ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;
