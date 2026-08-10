/**
 * useUsersStore.js
 * 
 * Why Zustand was chosen:
 * 1. Simplicity: Allows us to manage complex state transitions (such as mapping limits and skips for pagination alongside debouncing user search inputs) without complex nested reducers.
 * 2. Async Actions: Enables encapsulation of all network logic (fetching users, editing details, and deleting rows) inside simple async store functions.
 * 3. Small Footprint: Fits perfectly in this frontend technical assessment without needing large middleware like Redux Toolkit.
 */

import { create } from "zustand";
import axios from "axios";

const useUsersStore = create((set, get) => ({
  users: [],
  loading: false,
  initialLoading: true,
  error: "",
  page: 0,
  rowsPerPage: 10,
  total: 0,
  searchQuery: "",
  debouncedQuery: "",
  selectedUser: null,

  setSearchQuery: (query) => set({ searchQuery: query }),
  setDebouncedQuery: (query) => set({ debouncedQuery: query, page: 0 }),
  setPage: (page) => set({ page }),
  setRowsPerPage: (rowsPerPage) => set({ rowsPerPage, page: 0 }),

  fetchUsers: async () => {
    const { debouncedQuery, page, rowsPerPage } = get();
    set({ loading: true, error: "" });
    try {
      const skip = page * rowsPerPage;
      let url = `https://dummyjson.com/users?limit=${rowsPerPage}&skip=${skip}`;

      if (debouncedQuery.trim() !== "") {
        // Split query into terms to support full names search
        const terms = debouncedQuery.trim().split(/\s+/);
        const apiQuery = terms[0] || "";
        url = `https://dummyjson.com/users/search?q=${encodeURIComponent(apiQuery)}&limit=100&skip=0`;
      }

      const response = await axios.get(url);
      let finalUsers = response.data.users;
      let total = response.data.total;

      if (debouncedQuery.trim() !== "") {
        const queryLower = debouncedQuery.toLowerCase();
        const terms = queryLower.split(/\s+/);

        // Filter locally to match all terms against full name, email, phone, and company
        finalUsers = finalUsers.filter((user) => {
          const fullName = `${user.firstName || ""} ${user.lastName || ""}`.toLowerCase();
          const email = (user.email || "").toLowerCase();
          const phone = user.phone || "";
          const company = (user.company?.name || "").toLowerCase();

          return terms.every(
            (term) =>
              fullName.includes(term) ||
              email.includes(term) ||
              phone.includes(term) ||
              company.includes(term)
          );
        });

        total = finalUsers.length;
        finalUsers = finalUsers.slice(skip, skip + rowsPerPage);
      }

      set({
        users: finalUsers,
        total: total,
      });
    } catch (err) {
      set({ error: "Failed to load users" });
    } finally {
      set({ loading: false, initialLoading: false });
    }
  },

  deleteUser: async (id) => {
    try {
      await axios.delete(`https://dummyjson.com/users/${id}`);
      set((state) => ({
        users: state.users.filter((user) => user.id !== id),
        total: Math.max(0, state.total - 1),
      }));
      return true;
    } catch (err) {
      console.error("Failed to delete user", err);
      return false;
    }
  },

  editUser: async (id, updatedData) => {
    try {
      const response = await axios.put(`https://dummyjson.com/users/${id}`, updatedData);
      set((state) => ({
        users: state.users.map((u) => (u.id === id ? { ...u, ...response.data } : u)),
      }));
      return true;
    } catch (err) {
      console.error("Failed to update user", err);
      return false;
    }
  },

  fetchUserById: async (id) => {
    set({ loading: true, error: "" });
    try {
      const response = await axios.get(`https://dummyjson.com/users/${id}`);
      set({ selectedUser: response.data });
      return response.data;
    } catch (err) {
      set({ error: "Failed to load user details. User may not exist." });
      throw err;
    } finally {
      set({ loading: false });
    }
  },
}));

export default useUsersStore;
