import React, { createContext, useContext, useState, useEffect } from "react";
import { getUserFromStorage, saveUserToStorage, clearUserFromStorage } from "../utils/authStorage";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = getUserFromStorage();
    if (storedUser) setUser(storedUser);
  }, []);

  const login = (userData) => {
    saveUserToStorage(userData); // use helper instead of raw localStorage
    setUser(userData);
  };

  const logout = () => {
    clearUserFromStorage();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
