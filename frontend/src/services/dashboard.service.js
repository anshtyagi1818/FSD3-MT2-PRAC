const API_URL = import.meta.env.VITE_API_URL || "";

export const getDashboardStats = async () => {
  const response = await fetch(`${API_URL}/api/dashboard`);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Unable to load dashboard");
  return data;
};
