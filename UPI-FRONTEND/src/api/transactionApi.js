import axiosClient from "./axiosClient";

// params can include: riskLevel, customerId, page, limit
export const getTransactions = async (params = {}) => {
  const response = await axiosClient.get("/transactions", { params });
  return response.data;
};

export const getTransactionById = async (id) => {
  const response = await axiosClient.get(`/transactions/${id}`);
  return response.data;
};

export const createTransaction = async (data) => {
  const response = await axiosClient.post("/transactions", data);
  return response.data;
};
