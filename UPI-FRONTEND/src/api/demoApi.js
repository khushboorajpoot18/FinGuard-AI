import axiosClient from "./axiosClient";

export const generateDemoData = async () => {
  const response = await axiosClient.post("/demo/generate");
  return response.data;
};

export const resetDemoData = async () => {
  const response = await axiosClient.delete("/demo/reset");
  return response.data;
};
