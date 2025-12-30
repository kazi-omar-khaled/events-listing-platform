import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../lib/store/authStore";
import "../CSS/Register.css"; 
import Header from "../components/Header";

const Register = () => {
  const register = useAuthStore((s) => s.register);
  const loading = useAuthStore((s) => s.loading);
  const error = useAuthStore((s) => s.error);

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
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

    if (!form.name || !form.email || !form.password) {
      showToast("All fields are mandatory", "error");
      return;
    }

    await register(form);

    if (!error) {
      showToast("Registration successful!", "success");

      // Reset form
      setForm({
        name: "",
        email: "",
        password: "",
      });

      // Redirect to login page
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    }
  };

  return (
    <div>
      <Header />

      <div className="register-container">
      <div className="register-card">
        <h2>Create Account</h2>
        <p className="subtitle">Register to continue</p>

        <form onSubmit={submitHandler}>
          <input
            type="text"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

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
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        {/* SWITCH TO LOGIN */}
        <p className="switch-text">
          Already have an account?
          <span
            className="switch-link"
            onClick={() => navigate("/login")}
          >
            Login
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

export default Register;
