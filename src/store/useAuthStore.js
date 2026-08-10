/**
 * useAuthStore.js
 * 
 * Why Zustand was chosen:
 * 1. Simplicity: Extremely easy to set up and use compared to Redux, requiring zero boilerplate code.
 * 2. Small Footprint: A lightweight state management library that doesn't bloat the application package bundle size.
 * 3. Easy Global State Management: Simple React Hooks based consumption, keeping components automatically in sync.
 * 4. Async Actions: Handles async actions (like API calls) directly inside the store cleanly.
 * 5. Suitability: Perfect for small to medium-sized applications.
 */

import { create } from "zustand";
import axios from "axios";

const getInitialToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("token");
  }
  return null;
};

const getInitialUser = () => {
  if (typeof window !== "undefined") {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  }
  return null;
};

const useAuthStore = create((set) => {
  const token = getInitialToken();
  const user = getInitialUser();

  return {
    token,
    user,
    isAuthenticated: !!token,

    login: async (username, password) => {
      const response = await axios.post("https://dummyjson.com/auth/login", {
        username,
        password,
      });

      const { accessToken, ...userData } = response.data;

      set({
        token: accessToken,
        user: userData,
        isAuthenticated: true,
      });

      if (typeof window !== "undefined") {
        localStorage.setItem("token", accessToken);
        localStorage.setItem("user", JSON.stringify(userData));
      }
    },

    logout: () => {
      set({
        token: null,
        user: null,
        isAuthenticated: false,
      });

      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    },
  };
});

export default useAuthStore;
