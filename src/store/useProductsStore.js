/**
 * useProductsStore.js
 * 
 * Why Zustand was chosen:
 * 1. Simplicity: Allows us to manage complex state interaction between category filtering and search queries with clean state actions.
 * 2. Async Actions: Simplifies requesting product categories and item details within unified async actions, keeping components clean and readable.
 * 3. Suitability: Bypasses the boilerplate of Redux (which requires configureStore, createSlice, dispatch, and selector boilerplate) for small–medium applications.
 */

import { create } from "zustand";
import axios from "axios";

const useProductsStore = create((set, get) => ({
  products: [],
  categories: [],
  selectedCategory: "",
  searchQuery: "",
  debouncedQuery: "",
  loading: false,
  initialLoading: true,
  error: "",
  page: 0,
  rowsPerPage: 10,
  total: 0,
  selectedProduct: null,

  setSearchQuery: (query) => {
    set({ searchQuery: query });
    if (query.trim() !== "") {
      set({ selectedCategory: "" });
    }
  },
  setDebouncedQuery: (query) => set({ debouncedQuery: query, page: 0 }),
  setSelectedCategory: (category) => {
    set({ selectedCategory: category, page: 0 });
    if (category !== "") {
      set({ searchQuery: "", debouncedQuery: "" });
    }
  },
  setPage: (page) => set({ page }),
  setRowsPerPage: (rowsPerPage) => set({ rowsPerPage, page: 0 }),

  fetchCategories: async () => {
    try {
      const response = await axios.get("https://dummyjson.com/products/categories");
      set({ categories: response.data });
    } catch (err) {
      console.error("Failed to load categories", err);
    }
  },

  fetchProducts: async () => {
    const { selectedCategory, debouncedQuery, page, rowsPerPage } = get();
    set({ loading: true, error: "" });
    try {
      const skip = page * rowsPerPage;
      let url = `https://dummyjson.com/products?limit=${rowsPerPage}&skip=${skip}`;

      if (selectedCategory) {
        url = `https://dummyjson.com/products/category/${selectedCategory}?limit=${rowsPerPage}&skip=${skip}`;
      } else if (debouncedQuery.trim() !== "") {
        url = `https://dummyjson.com/products/search?q=${encodeURIComponent(
          debouncedQuery
        )}&limit=${rowsPerPage}&skip=${skip}`;
      }

      const response = await axios.get(url);
      set({
        products: response.data.products,
        total: response.data.total,
      });
    } catch (err) {
      set({ error: "Failed to load products" });
    } finally {
      set({ loading: false, initialLoading: false });
    }
  },

  fetchProductById: async (id) => {
    set({ loading: true, error: "" });
    try {
      const response = await axios.get(`https://dummyjson.com/products/${id}`);
      set({ selectedProduct: response.data });
      return response.data;
    } catch (err) {
      set({ error: "Failed to load product details. Product may not exist." });
      throw err;
    } finally {
      set({ loading: false });
    }
  },
}));

export default useProductsStore;
