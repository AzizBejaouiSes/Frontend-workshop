import axios from "axios";
import { marketingData } from "./marketingData";

const API_BASE = "/api";

export const api = {
  async getDashboardData(_dateRange?: string) {
    await new Promise((r) => setTimeout(r, 300));
    return marketingData;
  },
};

// Axios instance for future backend
export const axiosInstance = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});
