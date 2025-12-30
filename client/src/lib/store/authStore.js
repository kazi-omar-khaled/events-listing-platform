import { create } from "zustand";
import API from "../api/axios.js";


const useAuthStore = create((set) => ({
  isAuthenticated: false,
  loading: false,
  error: null,

  checkAuth: async () => {
    try {
      await API.get("/auth/me");
      set({ isAuthenticated: true });
    } catch {
      set({ isAuthenticated: false });
    }
  },

  register: async (data) => {
    try {
      set({ loading: true, error: null });
      await API.post("/auth/register", data);
    } catch (err) {
      set({ error: err.response?.data?.message });
    } finally {
      set({ loading: false });
    }
  },

  login: async (data) => {
    try {
      set({ loading: true, error: null });
      await API.post("/auth/login", data);
      set({ isAuthenticated: true });
    } catch (err) {
      set({ error: err.response?.data?.message });
    } finally {
      set({ loading: false });
    }
  },

  logout: async () => {
    await API.post("/auth/logout");
    set({ isAuthenticated: false });
  }
}));

export default useAuthStore; 
