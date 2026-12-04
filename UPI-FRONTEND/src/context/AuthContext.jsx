import { createContext, useState, useEffect } from "react";
import { loginUser, registerUser, getMyProfile } from "../api/authApi";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On first load, check if we already have a token and load the user's profile
  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem("finguard_token");
      const savedUser = localStorage.getItem("finguard_user");

      if (token && savedUser) {
        try {
          setUser(JSON.parse(savedUser));
          const freshProfile = await getMyProfile();
          setUser(freshProfile);
        } catch (error) {
          localStorage.removeItem("finguard_token");
          localStorage.removeItem("finguard_user");
          setUser(null);
        }
      }
      setLoading(false);
    };

    loadUser();
  }, []);

  const login = async (email, password) => {
    const data = await loginUser({ email, password });
    saveSession(data);
    return data;
  };

  const register = async (name, email, password, role) => {
    const data = await registerUser({ name, email, password, role });
    saveSession(data);
    return data;
  };

  const saveSession = (data) => {
    const { token, ...userInfo } = data;
    localStorage.setItem("finguard_token", token);
    localStorage.setItem("finguard_user", JSON.stringify(userInfo));
    setUser(userInfo);
  };

  const logout = () => {
    localStorage.removeItem("finguard_token");
    localStorage.removeItem("finguard_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};
