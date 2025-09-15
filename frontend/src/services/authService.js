import api from "./api";

export const signupUser = async ({ name, email, address, password, role }) => {
  const { data } = await api.post("/auth/signup", { name, email, address, password, role });
  return data;
};


export const loginUser = async (email, password) => {
  const { data } = await api.post("/auth/login", { email, password });
  return data; // backend returns { user: {...} }
};
