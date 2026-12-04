import axiosClient from "./axiosClient";

// params can include: status, riskLevel, page, limit
export const getFraudCases = async (params = {}) => {
  const response = await axiosClient.get("/fraud/cases", { params });
  return response.data;
};

export const getFraudCaseById = async (id) => {
  const response = await axiosClient.get(`/fraud/cases/${id}`);
  return response.data;
};

export const claimFraudCase = async (id) => {
  const response = await axiosClient.post(`/fraud/cases/${id}/claim`);
  return response.data;
};

export const addCaseNote = async (id, text) => {
  const response = await axiosClient.post(`/fraud/cases/${id}/notes`, { text });
  return response.data;
};

export const resolveFraudCase = async (id, resolution) => {
  const response = await axiosClient.put(`/fraud/cases/${id}/resolve`, { resolution });
  return response.data;
};
