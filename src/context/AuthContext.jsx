import { createContext } from "react";
import api from "../api/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const login = async (email, password) => {
    const res = await api.post("token/", {
  username: email,
  password: password
});
    localStorage.setItem("access", res.data.access);
    localStorage.setItem("refresh", res.data.refresh);
  };

  const register = (data) => api.post("api/auth/register/", data);
  const logout = () => localStorage.clear();

  return (
    <AuthContext.Provider value={{ login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
