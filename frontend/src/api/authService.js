import apiClient from "./apiClient";

export const loginAdmin = async (email, password) => {
  const res = await apiClient.post("/auth/login", { email, password });
  return res.data; // { token, admin }
};

export const logoutAdmin = () => localStorage.removeItem("token");
