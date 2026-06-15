"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/lib/data/products";
import { useOrder } from "@/components/OrderContext";
import { useTheme } from "@/components/ThemeContext";

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { openOrder } = useOrder();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.25, delay: index * 0.02 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: isDark ? "#12122a" : "#fff",
        borderRadius: isDark ? "14px" : "10px",
        border: isHovered
          ? (isDark ? "1px solid rgba(212,175,55,0.4)" : "1px solid #c9a84c")
          : (isDark ? "1px solid rgba(212,175,55,0.1)" : "1px solid #e5e7eb"),
        overflow: "hidden",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        boxShadow: isHovered
          ? (isDark ? "0 8px 32px rgba(212,175,55,0.12)" : "0 8px 25px rgba(0,0,0,0.1)")
          : "none",
        transform: isHovered ? "translateY(-3px)" : "translateY(0)",
      }}
    >
      {/* Image */}
      <Link href={`/urun/${product.slug}`} style={{ display: "block", position: "relative", aspectRatio: "1", background: isDark ? "#0f0f23" : "#f9fafb" }}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          style={{ opacity: isHovered ? 0 : 1, transition: "opacity 0.3s ease" }}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
        />
        <Image
          src={product.hoverImage}
          alt={`${product.name} - Detay`}
          fill
          className="object-cover"
          style={{ opacity: isHovered ? 1 : 0, transition: "opacity 0.3s ease" }}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
        />

        {/* Badge */}
        {product.badge && (
          <div style={{
            position: "absolute", bottom: "6px", left: "6px",
            background: isDark
              ? (product.badge === "En Cok Satan" ? "rgba(212,175,55,0.9)" : product.badge === "Yeni" ? "#34d399" : product.badge === "Premium" || product.badge === "Luks Seri" ? "#d4af37" : "#818cf8")
              : (product.badge === "En Cok Satan" ? "#f27a1a" : product.badge === "Yeni" ? "#10b981" : product.badge === "Premium" || product.badge === "Luks Seri" ? "#c9a84c" : "#6366f1"),
            color: isDark ? "#0a0a1a" : "white",
            fontSize: "9px", fontWeight: "700",
            padding: "3px 8px", borderRadius: "4px",
          }}>
            {product.badge}
          </div>
        )}

        {/* Discount */}
        <div style={{
          position: "absolute", top: "6px", right: "6px",
          background: "#ef4444", color: "white", fontSize: "10px",
          fontWeight: "800", padding: "2px 6px", borderRadius: "4px",
        }}>
          -%{discount}
        </div>

        {/* Kisiye Ozel */}
        {product.customizable && (
          <div style={{
            position: "absolute", top: "6px", left: "6px",
            background: isDark ? "rgba(10,10,26,0.85)" : "rgba(0,0,0,0.7)",
            color: isDark ? "#d4af37" : "#c9a84c",
            fontSize: "8px", fontWeight: "700", padding: "2px 6px",
            borderRadius: "4px", letterSpacing: "0.03em",
          }}>
            &#10022; KISIYE OZEL
          </div>
        )}

        {/* Favorite Icon */}
        <div style={{
          position: "absolute", top: "6px", right: isHovered ? "6px" : "-30px",
          transition: "right 0.2s ease",
          background: isDark ? "rgba(18,18,42,0.9)" : "white",
          width: "28px", height: "28px",
          borderRadius: "50%", display: "flex", alignItems: "center",
          justifyContent: "center",
          boxShadow: isDark ? "0 2px 8px rgba(0,0,0,0.3)" : "0 2px 8px rgba(0,0,0,0.1)",
          marginTop: "24px",
          border: isDark ? "1px solid rgba(212,175,55,0.15)" : "none",
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#d4af37" : "#6b7280"} strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </div>
      </Link>

      {/* Info */}
      <div style={{ padding: "8px 10px 10px" }}>
        <div style={{ fontSize: "10px", color: isDark ? "#d4af37" : "#c9a84c", fontWeight: "600", marginBottom: "2px" }}>SheLife</div>

        <Link href={`/urun/${product.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
          <h3 style={{
            fontSize: "11px", fontWeight: "500",
            color: isDark ? "#e0e0f0" : "#4b5563",
            lineHeight: "1.3", marginBottom: "4px",
            display: "-webkit-box", WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical", overflow: "hidden",
            minHeight: "28px",
          }}>
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div style={{ display: "flex", alignItems: "center", gap: "3px", marginBottom: "4px" }}>
          <div style={{ display: "flex", gap: "1px" }}>
            {[...Array(5)].map((_, i) => (
              <svg key={i} width="10" height="10" viewBox="0 0 24 24"
                fill={i < Math.floor(product.rating) ? (isDark ? "#d4af37" : "#FBBF24") : (isDark ? "#2a2a4a" : "#E5E7EB")}>
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
          <span style={{ fontSize: "9px", color: isDark ? "#6b6b85" : "#9ca3af" }}>({product.reviewCount})</span>
        </div>

        {/* Favorites count */}
        <div style={{ fontSize: "9px", color: "#ef4444", marginBottom: "6px" }}>
          &#10084;&#65039; {Math.floor(product.reviewCount * 1.4)} kisi favoriledi
        </div>

        {/* Price */}
        <div style={{ display: "flex", alignItems: "baseline", gap: "6px", marginBottom: "8px" }}>
          <span style={{ fontSize: "16px", fontWeight: "800", color: isDark ? "#d4af37" : "#f27a1a", lineHeight: "1" }}>
            {product.price}
            <span style={{ fontSize: "11px" }}> TL</span>
          </span>
          <span style={{ fontSize: "10px", color: isDark ? "#6b6b85" : "#9ca3af", textDecoration: "line-through" }}>
            {product.oldPrice} TL
          </span>
        </div>

        {/* CTA */}
        <button
          onClick={(e) => { e.preventDefault(); openOrder(product); }}
          style={{
            width: "100%", display: "flex", alignItems: "center", justifyContent: "center",
            gap: "4px",
            background: isDark
              ? "linear-gradient(135deg, #d4af37, #b8941f)"
              : "linear-gradient(to right, #f27a1a, #e55d0a)",
            color: isDark ? "#0a0a1a" : "white",
            fontSize: "11px", fontWeight: "700",
            padding: "8px 4px", borderRadius: "8px", border: "none",
            cursor: "pointer", transition: "all 0.2s",
          }}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          Siparis Ver
        </button>

        {/* Shipping */}
        <div style={{ display: "flex", alignItems: "center", gap: "3px", marginTop: "5px" }}>
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#34d399" : "#10b981"} strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span style={{ fontSize: "8px", color: isDark ? "#6b6b85" : "#6b7280" }}>Ucretsiz Kargo &bull; Kapida Odeme</span>
        </div>
      </div>
    </motion.div>
  );
}
