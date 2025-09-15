import api from "./api";

export const getStores = async () => {
  const { data } = await api.get("/stores");
  return data;
};

export const rateStore = async (storeId, rating) => {
  const { data } = await api.post("/ratings", { storeId, rating });
  return data;
};
