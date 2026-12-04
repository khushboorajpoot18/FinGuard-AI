import axiosClient from "./axiosClient";

export const getSummary = async () => {
  const response = await axiosClient.get("/dashboard/summary");
  return response.data;
};

export const getRiskDistribution = async () => {
  const response = await axiosClient.get("/dashboard/risk-distribution");
  return response.data;
};

export const getFraudTrend = async () => {
  const response = await axiosClient.get("/dashboard/fraud-trend");
  return response.data;
};
