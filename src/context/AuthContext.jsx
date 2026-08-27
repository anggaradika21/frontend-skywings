import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("simas_user");

    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("simas_token") || null;
  });

  const login = (userData, tokenData) => {
    localStorage.setItem(
      "simas_user",
      JSON.stringify(userData)
    );

    localStorage.setItem("simas_token", tokenData);

    setUser(userData);
    setToken(tokenData);
  };

  const logout = () => {
    localStorage.removeItem("simas_user");
    localStorage.removeItem("simas_token");

    setUser(null);
    setToken(null);
  };

  const isAuthenticated = !!user && !!token;

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}