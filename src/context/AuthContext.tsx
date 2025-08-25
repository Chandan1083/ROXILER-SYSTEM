import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";

interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "store" | "user";
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string) => {
    // ⚡ Demo authentication (replace with API later)
    if (email === "admin@test.com" && password === "1234") {
      const newUser = { id: 1, name: "Admin User", email, role: "admin" as const };
      localStorage.setItem("currentUser", JSON.stringify(newUser));
      setUser(newUser);
      return true;
    } else if (email === "store@test.com" && password === "1234") {
      const newUser = { id: 2, name: "Store Owner", email, role: "store" as const };
      localStorage.setItem("currentUser", JSON.stringify(newUser));
      setUser(newUser);
      return true;
    } else if (email === "user@test.com" && password === "1234") {
      const newUser = { id: 3, name: "Normal User", email, role: "user" as const };
      localStorage.setItem("currentUser", JSON.stringify(newUser));
      setUser(newUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
