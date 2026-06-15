"use client";

import { useState, createContext, useContext } from "react";
import type { Product } from "@/lib/data/products";

// Global state for order modal
interface OrderContextType {
  selectedProduct: Product | null;
  isModalOpen: boolean;
  openOrder: (product: Product) => void;
  closeOrder: () => void;
}

const OrderContext = createContext<OrderContextType>({
  selectedProduct: null,
  isModalOpen: false,
  openOrder: () => {},
  closeOrder: () => {},
});

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openOrder = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeOrder = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProduct(null), 300);
  };

  return (
    <OrderContext.Provider value={{ selectedProduct, isModalOpen, openOrder, closeOrder }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  return useContext(OrderContext);
}
