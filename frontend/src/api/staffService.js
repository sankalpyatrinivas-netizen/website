import apiClient from "./apiClient";

// Admin + Manager
export const getStaff = async () => {
  const res = await apiClient.get("/staff");
  return res.data;
};

// Admin only
export const addStaff = async (staff) => {
  const res = await apiClient.post("/staff", staff);
  return res.data;
};

// Admin only
export const updateStaff = async (id, staff) => { 
  const res = await apiClient.put(`/staff/${id}`, staff);
  return res.data;
};

// Admin only
export const deleteStaff = async (id) => {
  const res = await apiClient.delete(`/staff/${id}`);
  return res.data;
};
