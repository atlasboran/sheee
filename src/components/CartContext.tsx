"use client";

import { createContext, useContext, useState, useEffect } from "react";
import type { Product } from "@/lib/data/products";

export interface CartItem {
  product: Product;
  doorText: string;
  doorNumber: string;
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, doorText: string, doorNumber: string, selectedSize: string, selectedColor: string) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextType>({
  items: [],
  addToCart: () => {},
  removeFromCart: () => {},
  clearCart: () => {},
  totalItems: 0,
  totalPrice: 0,
  isCartOpen: false,
  openCart: () => {},
  closeCart: () => {},
});

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("shelife-cart");
    if (saved) setItems(JSON.parse(saved));
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("shelife-cart", JSON.stringify(items));
    }
  }, [items, mounted]);

  const addToCart = (product: Product, doorText: string, doorNumber: string, selectedSize: string, selectedColor: string) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id && i.doorText === doorText && i.doorNumber === doorNumber && i.selectedSize === selectedSize && i.selectedColor === selectedColor);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.doorText === doorText && i.doorNumber === doorNumber && i.selectedSize === selectedSize && i.selectedColor === selectedColor
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, doorText, doorNumber, selectedSize, selectedColor, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: number) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  if (!mounted) return <>{children}</>;

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, clearCart, totalItems, totalPrice, isCartOpen, openCart: () => setIsCartOpen(true), closeCart: () => setIsCartOpen(false) }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
