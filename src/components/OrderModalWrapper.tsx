"use client";

import { useOrder } from "@/components/OrderContext";
import OrderModal from "@/components/OrderModal";

export default function OrderModalWrapper() {
  const { selectedProduct, isModalOpen, closeOrder } = useOrder();
  return (
    <OrderModal product={selectedProduct} isOpen={isModalOpen} onClose={closeOrder} />
  );
}
