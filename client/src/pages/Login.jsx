import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../lib/store/authStore";
import "../CSS/Login.css"; 
import Header from "../components/Header";

const Login = () => {
  const login = useAuthStore((s) => s.login);
  const loading = useAuthStore((s) => s.loading);
  const error = useAuthStore((s) => s.error);

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "", // success | error
  });

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast({ show: false, message: "", type: "" });
    }, 3000);
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      showToast("Email and password are mandatory", "error");
      return;
    }

    await login(form);

    if (!error) {
      showToast("Login successful!", "success");

      // Reset form
      setForm({
        email: "",
        password: "",
      });

      // Redirect to dashboard
      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);
    }
  };

  return (
    <div>
      <Header />

      <div className="login-container">
      <div className="login-card">
        <h2>Welcome Back</h2>
        <p className="subtitle">Login to your account</p>

        <form onSubmit={submitHandler}>
          <input
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* SWITCH TO REGISTER */}
        <p className="switch-text">
          Don’t have an account?
          <span
            className="switch-link"
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>
      </div>

      {/* TOAST */}
      {toast.show && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}
    </div>

    </div>
    
  );
};

export default Login;
