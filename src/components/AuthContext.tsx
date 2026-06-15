"use client";

import { createContext, useContext, useState, useEffect } from "react";

export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  createdAt: string;
}

export interface Order {
  id: string;
  productName: string;
  productImage: string;
  price: number;
  doorText: string;
  doorNumber: string;
  status: "hazirlaniyor" | "kargoda" | "teslim-edildi";
  date: string;
  address: string;
  city: string;
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => boolean;
  register: (email: string, password: string, name: string) => boolean;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  orders: Order[];
  addOrder: (order: Omit<Order, "id" | "date" | "status">) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoggedIn: false,
  login: () => false,
  register: () => false,
  logout: () => {},
  updateProfile: () => {},
  orders: [],
  addOrder: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Varsayilan admin kullanici olustur
    const users = JSON.parse(localStorage.getItem("shelife-users") || "[]");
    if (!users.find((u: { email: string }) => u.email === "akyakapro@gmail.com")) {
      users.push({
        id: "admin-1",
        email: "akyakapro@gmail.com",
        password: "Bilge3550.",
        name: "Admin",
        phone: "",
        address: "",
        city: "",
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem("shelife-users", JSON.stringify(users));
    }
    const savedUser = localStorage.getItem("shelife-user");
    const savedOrders = localStorage.getItem("shelife-orders");
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
  }, []);

  const login = (email: string, password: string): boolean => {
    const users = JSON.parse(localStorage.getItem("shelife-users") || "[]");
    const found = users.find((u: { email: string; password: string }) => u.email === email && u.password === password);
    if (found) {
      const userData: User = { id: found.id, email: found.email, name: found.name, phone: found.phone || "", address: found.address || "", city: found.city || "", createdAt: found.createdAt };
      setUser(userData);
      localStorage.setItem("shelife-user", JSON.stringify(userData));
      const userOrders = JSON.parse(localStorage.getItem(`shelife-orders-${found.id}`) || "[]");
      setOrders(userOrders);
      localStorage.setItem("shelife-orders", JSON.stringify(userOrders));
      return true;
    }
    return false;
  };

  const register = (email: string, password: string, name: string): boolean => {
    const users = JSON.parse(localStorage.getItem("shelife-users") || "[]");
    if (users.find((u: { email: string }) => u.email === email)) return false;
    const newUser = {
      id: Date.now().toString(),
      email,
      password,
      name,
      phone: "",
      address: "",
      city: "",
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    localStorage.setItem("shelife-users", JSON.stringify(users));
    const userData: User = { id: newUser.id, email, name, phone: "", address: "", city: "", createdAt: newUser.createdAt };
    setUser(userData);
    localStorage.setItem("shelife-user", JSON.stringify(userData));
    setOrders([]);
    localStorage.setItem("shelife-orders", "[]");
    return true;
  };

  const logout = () => {
    setUser(null);
    setOrders([]);
    localStorage.removeItem("shelife-user");
    localStorage.removeItem("shelife-orders");
  };

  const updateProfile = (data: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
    localStorage.setItem("shelife-user", JSON.stringify(updated));
    // Update in users array too
    const users = JSON.parse(localStorage.getItem("shelife-users") || "[]");
    const idx = users.findIndex((u: { id: string }) => u.id === user.id);
    if (idx >= 0) {
      users[idx] = { ...users[idx], ...data };
      localStorage.setItem("shelife-users", JSON.stringify(users));
    }
  };

  const addOrder = (order: Omit<Order, "id" | "date" | "status">) => {
    const newOrder: Order = {
      ...order,
      id: Date.now().toString(),
      date: new Date().toISOString(),
      status: "hazirlaniyor",
    };
    const updated = [newOrder, ...orders];
    setOrders(updated);
    localStorage.setItem("shelife-orders", JSON.stringify(updated));
    if (user) {
      localStorage.setItem(`shelife-orders-${user.id}`, JSON.stringify(updated));
    }
  };

  if (!mounted) return <>{children}</>;

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, register, logout, updateProfile, orders, addOrder }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
