import { createContext, useState } from "react";
import { loginRequest, registerRequest } from "../services/api";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");

    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem("token");
});

  async function login(email, password) {
     console.log("AUTH CONTEXT EMAIL:", email);
    console.log("AUTH CONTEXT PASSWORD:", password);

    const data = await loginRequest(email, password);
    console.log("LOGIN DATA:", data);

    setUser(data.user);
    setToken(data.token);

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
  }

  async function register(name, email, password) {
    await registerRequest(name, email, password);
  }

  function logout() {
    setUser(null);
    setToken(null);

    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }
  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
