import {
  createContext,
  useContext,
  useState,
} from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // =====================================================
  // DATA USER DUMMY
  // NANTI AKAN DIGANTI DENGAN LARAVEL API
  // =====================================================

  const users = [
    {
      id: 1,
      name: "Administrator",
      username: "admin",
      password: "123456",
      role: "admin",
    },
    {
      id: 2,
      name: "Pimpinan",
      username: "pimpinan",
      password: "123456",
      role: "pimpinan",
    },
    {
      id: 3,
      name: "Pengguna",
      username: "pengguna",
      password: "123456",
      role: "pengguna",
    },
  ];

  // =====================================================
  // CEK LOGIN YANG TERSIMPAN
  // =====================================================

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");

    if (!savedUser) {
      return null;
    }

    try {
      return JSON.parse(savedUser);
    } catch {
      localStorage.removeItem("user");
      return null;
    }
  });

  // =====================================================
  // LOGIN
  // =====================================================

  const login = (username, password) => {
    const foundUser = users.find(
      (item) =>
        item.username === username &&
        item.password === password
    );

    if (!foundUser) {
      return {
        success: false,
        message: "Username atau password salah.",
      };
    }

    const userData = {
      id: foundUser.id,
      name: foundUser.name,
      username: foundUser.username,
      role: foundUser.role,
    };

    setUser(userData);

    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    );

    localStorage.setItem(
      "isLoggedIn",
      "true"
    );

    return {
      success: true,
      user: userData,
    };
  };

  // =====================================================
  // LOGOUT
  // =====================================================

  const logout = () => {
    setUser(null);

    localStorage.removeItem("user");
    localStorage.removeItem("isLoggedIn");
  };

  // =====================================================
  // VALUE
  // =====================================================

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// =======================================================
// CUSTOM HOOK
// =======================================================

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth harus digunakan di dalam AuthProvider"
    );
  }

  return context;
}