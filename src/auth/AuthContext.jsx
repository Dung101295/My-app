// src/auth/AuthContext.jsx
import { createContext, useContext, useEffect, useState } from "react";

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem("auth_user");
    if (raw) setUser(JSON.parse(raw));
  }, []);

  const login = async ({ email, password }) => {
    if (!email || !password) throw new Error("Vui lòng nhập email và mật khẩu");
    const u = { id: Date.now(), email, name: email.split("@")[0] };
    setUser(u);
    localStorage.setItem("auth_user", JSON.stringify(u));
    return u;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("auth_user");
  };

  return (
    <AuthCtx.Provider value={{ user, login, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthCtx);
  // 🔐 Fallback an toàn để tránh crash trắng trang
  if (!ctx) {
    return {
      user: null,
      login: async () => { throw new Error("Auth chưa sẵn sàng"); },
      logout: () => {}
    };
  }
  return ctx;
}