"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Container from "@/components/Container";
import { useOrder } from "@/components/OrderContext";
import { useTheme } from "@/components/ThemeContext";
import { useCart } from "@/components/CartContext";
import type { Product } from "@/lib/data/products";
import { siteInfo, badges } from "@/lib/data/products";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

const SIZES = [
  { label: "10×20 cm", value: "10x20", priceAdd: 0 },
  { label: "15×25 cm", value: "15x25", priceAdd: 50 },
  { label: "20×35 cm", value: "20x35", priceAdd: 100 },
];

const COLORS = [
  { label: "Ceviz-Siyah", value: "ceviz", frameBg: "#2a2a2a", boardBg: "#5C3A1E", textColor: "#FFFFFF", numColor: "#FFFFFF" },
  { label: "Siyah-Siyah", value: "siyah", frameBg: "#1a1a1a", boardBg: "#222222", textColor: "#FFFFFF", numColor: "#FFFFFF" },
  { label: "Siyah-Altın", value: "siyah-altin", frameBg: "#c5a44e", boardBg: "#1a1a1a", textColor: "#D4AF37", numColor: "#D4AF37" },
  { label: "Ceviz-Ceviz", value: "ceviz-ceviz", frameBg: "#3d2512", boardBg: "#6B4226", textColor: "#FFFFFF", numColor: "#FFFFFF" },
  { label: "Beyaz", value: "beyaz", frameBg: "#d4d0c8", boardBg: "#F5F0E8", textColor: "#2a2a2a", numColor: "#2a2a2a" },
];

export default function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [doorText, setDoorText] = useState("");
  const [doorNumber, setDoorNumber] = useState("");
  const [selectedSize, setSelectedSize] = useState(SIZES[0].value);
  const [selectedColor, setSelectedColor] = useState(COLORS[0].value);
  const [cartError, setCartError] = useState("");
  const [addedToCart, setAddedToCart] = useState(false);
  const { openOrder } = useOrder();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { addToCart } = useCart();
  const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
  const sizeObj = SIZES.find((s) => s.value === selectedSize) || SIZES[0];
  const colorObj = COLORS.find((c) => c.value === selectedColor) || COLORS[0];
  const mockupReady = doorText.trim() && doorNumber.trim();
  const finalPrice = product.price + sizeObj.priceAdd;

  const handleAddToCart = () => {
    if (!doorText.trim()) { setCartError("Soyisim yazmanız zorunludur!"); return; }
    if (!doorNumber.trim()) { setCartError("Kapı numarası yazmanız zorunludur!"); return; }
    setCartError("");
    addToCart(product, doorText, doorNumber, selectedSize, selectedColor);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const images = [product.image];

  return (
    <>
      {/* Breadcrumb */}
      <div style={{ background: isDark ? "#0d0d20" : "#f9fafb", borderBottom: isDark ? "1px solid rgba(212,175,55,0.1)" : "1px solid #e5e7eb", padding: "10px 0" }}>
        <Container>
          <nav style={{ fontSize: "12px", color: isDark ? "#6b6b85" : "#6b7280", display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
            <Link href="/" style={{ color: isDark ? "#6b6b85" : "#6b7280", textDecoration: "none" }}>Ana Sayfa</Link>
            <span>›</span>
            <Link href="/#urunler" style={{ color: isDark ? "#6b6b85" : "#6b7280", textDecoration: "none" }}>Ürünler</Link>
            <span>›</span>
            <span style={{ color: isDark ? "#f5f5f7" : "#1f2937", fontWeight: "500" }}>{product.name}</span>
          </nav>
        </Container>
      </div>

      {/* Product Detail */}
      <section style={{ padding: "24px 0 40px", background: isDark ? "#0a0a1a" : "#fff" }}>
        <Container>
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "24px" }} className="product-detail-grid">
            {/* Left: Images */}
            <div>
              {/* Main Image */}
              <motion.div
                key={selectedImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{
                  position: "relative",
                  aspectRatio: "1",
                  borderRadius: "12px",
                  overflow: "hidden",
                  background: isDark ? "#12122a" : "#f9fafb",
                  border: isDark ? "1px solid rgba(212,175,55,0.15)" : "1px solid #e5e7eb",
                  marginBottom: "10px",
                }}
              >
                <Image
                  src={images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {/* Discount badge */}
                <div style={{
                  position: "absolute", top: "12px", left: "12px",
                  background: "#ef4444", color: "white", fontSize: "12px",
                  fontWeight: "800", padding: "4px 10px", borderRadius: "8px",
                }}>
                  -%{discount}
                </div>
              </motion.div>

              {/* Thumbnail strip - only show if multiple images */}
              {images.length > 1 && (
                <div style={{ display: "flex", gap: "6px" }}>
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      style={{
                        position: "relative",
                        width: "64px",
                        height: "64px",
                        borderRadius: "8px",
                        overflow: "hidden",
                        border: selectedImage === i ? (isDark ? "2px solid #d4af37" : "2px solid #f27a1a") : (isDark ? "2px solid rgba(255,255,255,0.1)" : "2px solid #e5e7eb"),
                        cursor: "pointer",
                        padding: 0,
                        background: "none",
                      }}
                    >
                      <Image src={img} alt="" fill className="object-cover" sizes="64px" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Product Info */}
            <div>
              {/* Brand */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                <span style={{ fontSize: "13px", color: "#d4af37", fontWeight: "600" }}>SheLife</span>
                {product.badge && (
                  <span style={{
                    fontSize: "10px", fontWeight: "700", padding: "2px 8px", borderRadius: "4px",
                    background: isDark ? "rgba(212,175,55,0.15)" : "#fef3c7",
                    color: isDark ? "#d4af37" : "#92400e",
                    border: isDark ? "1px solid rgba(212,175,55,0.3)" : "1px solid #fde68a",
                  }}>
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Title */}
              <h1 style={{
                fontSize: "clamp(18px, 3vw, 24px)", fontWeight: "700", color: isDark ? "#f5f5f7" : "#1f2937",
                lineHeight: "1.3", marginBottom: "10px",
              }}>
                {product.name}
              </h1>

              {/* Rating */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
                  <span style={{ fontSize: "14px", fontWeight: "700", color: isDark ? "#f5f5f7" : "#1f2937" }}>{product.rating}</span>
                  <div style={{ display: "flex", gap: "1px" }}>
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i < Math.floor(product.rating) ? (isDark ? "#d4af37" : "#FBBF24") : (isDark ? "#2a2a3d" : "#E5E7EB")}>
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <span style={{ fontSize: "12px", color: isDark ? "#6b6b85" : "#6b7280" }}>{product.reviewCount} Değerlendirme</span>
                <span style={{ fontSize: "12px", color: isDark ? "#6b6b85" : "#6b7280" }}>|</span>
                <span style={{ fontSize: "12px", color: "#ef4444" }}>
                  ❤️ {Math.floor(product.reviewCount * 1.4)} kişi favoriledi
                </span>
              </div>

              {/* Price Box */}
              <div style={{
                background: isDark ? "rgba(212,175,55,0.08)" : "#fff7ed", borderRadius: "12px", padding: "16px",
                border: isDark ? "1px solid rgba(212,175,55,0.2)" : "1px solid #fed7aa", marginBottom: "16px",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px" }}>
                  <span style={{
                    background: "#ef4444", color: "white", fontSize: "11px",
                    fontWeight: "700", padding: "3px 8px", borderRadius: "4px",
                  }}>
                    Site Özel Fiyatı
                  </span>
                  <span style={{
                    background: isDark ? "rgba(212,175,55,0.12)" : "#fef3c7",
                    color: isDark ? "#d4af37" : "#92400e", fontSize: "11px",
                    fontWeight: "600", padding: "3px 8px", borderRadius: "4px",
                    border: isDark ? "1px solid rgba(212,175,55,0.25)" : "1px solid #fde68a"
                  }}>
                    Pazaryerlerinde {product.oldPrice} TL
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
                  <span style={{ fontSize: "14px", color: isDark ? "#6b6b85" : "#9ca3af", textDecoration: "line-through" }}>
                    {product.oldPrice + sizeObj.priceAdd} TL
                  </span>
                  <span style={{ fontSize: "36px", fontWeight: "800", color: isDark ? "#d4af37" : "#f27a1a", lineHeight: "1" }}>
                    {finalPrice}
                    <span style={{ fontSize: "18px" }}> TL</span>
                  </span>
                </div>
              </div>

              {/* Delivery Info */}
              <div style={{
                display: "flex", flexDirection: "column", gap: "6px",
                marginBottom: "16px", padding: "12px",
                background: isDark ? "rgba(16,185,129,0.08)" : "#f0fdf4",
                borderRadius: "10px",
                border: isDark ? "1px solid rgba(16,185,129,0.2)" : "1px solid #bbf7d0",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontSize: "14px" }}>🚚</span>
                  <div>
                    <div style={{ fontSize: "12px", fontWeight: "600", color: isDark ? "#34d399" : "#15803d" }}>Ücretsiz Kargo</div>
                    <div style={{ fontSize: "11px", color: isDark ? "#6b6b85" : "#6b7280" }}>Tahmini Teslimat: 1-3 iş günü</div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontSize: "14px" }}>💵</span>
                  <div style={{ fontSize: "12px", fontWeight: "600", color: isDark ? "#34d399" : "#15803d" }}>Kapıda Nakit / Kart ile Ödeme</div>
                </div>
              </div>

              {/* Customization Fields */}
              <div style={{
                background: isDark ? "rgba(212,175,55,0.06)" : "#fffbeb",
                border: isDark ? "1px solid rgba(212,175,55,0.15)" : "1px solid #fde68a",
                borderRadius: "12px", padding: "14px", marginBottom: "14px",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "12px" }}>
                  <span style={{ fontSize: "14px" }}>&#9998;</span>
                  <span style={{ fontSize: "13px", fontWeight: "700", color: isDark ? "#d4af37" : "#92400e" }}>Ürününü Tasarla</span>
                </div>
                {cartError && (
                  <div style={{ background: isDark ? "rgba(239,68,68,0.1)" : "#fef2f2", border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444", fontSize: "12px", fontWeight: "600", padding: "8px 12px", borderRadius: "8px", marginBottom: "10px" }}>
                    {cartError}
                  </div>
                )}
                {addedToCart && (
                  <div style={{ background: isDark ? "rgba(16,185,129,0.1)" : "#ecfdf5", border: isDark ? "1px solid rgba(16,185,129,0.2)" : "1px solid #a7f3d0", color: isDark ? "#34d399" : "#059669", fontSize: "12px", fontWeight: "600", padding: "8px 12px", borderRadius: "8px", marginBottom: "10px" }}>
                    Ürün sepete eklendi!
                  </div>
                )}

                {/* Boyut Seçimi */}
                <div style={{ marginBottom: "12px" }}>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: "700", color: isDark ? "#a0a0b8" : "#374151", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Boyut Seçin</label>
                  <div style={{ display: "flex", gap: "6px" }}>
                    {SIZES.map((s) => (
                      <button
                        key={s.value}
                        onClick={() => { setSelectedSize(s.value);}}
                        style={{
                          flex: 1, padding: "10px 6px", borderRadius: "10px", cursor: "pointer",
                          fontSize: "12px", fontWeight: "700", textAlign: "center",
                          transition: "all 0.2s",
                          background: selectedSize === s.value
                            ? (isDark ? "linear-gradient(135deg, #d4af37, #b8941f)" : "linear-gradient(135deg, #f27a1a, #e55d0a)")
                            : (isDark ? "rgba(255,255,255,0.04)" : "white"),
                          color: selectedSize === s.value
                            ? (isDark ? "#0a0a1a" : "white")
                            : (isDark ? "#a0a0b8" : "#374151"),
                          border: selectedSize === s.value
                            ? "2px solid transparent"
                            : (isDark ? "2px solid rgba(212,175,55,0.2)" : "2px solid #e5e7eb"),
                        }}
                      >
                        {s.label}
                        {s.priceAdd > 0 && <div style={{ fontSize: "10px", fontWeight: "500", marginTop: "2px", opacity: 0.8 }}>+{s.priceAdd} TL</div>}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Renk Seçimi */}
                <div style={{ marginBottom: "12px" }}>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: "700", color: isDark ? "#a0a0b8" : "#374151", marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                    Renk: <span style={{ color: isDark ? "#d4af37" : "#f27a1a" }}>{colorObj.label}</span>
                  </label>
                  <div style={{ display: "flex", gap: "8px" }}>
                    {COLORS.map((c) => (
                      <button
                        key={c.value}
                        onClick={() => { setSelectedColor(c.value);}}
                        title={c.label}
                        style={{
                          width: "36px", height: "36px", borderRadius: "50%", cursor: "pointer",
                          background: c.boardBg, border: selectedColor === c.value
                            ? (isDark ? "3px solid #d4af37" : "3px solid #f27a1a")
                            : "3px solid transparent",
                          outline: selectedColor === c.value ? `2px solid ${isDark ? "#d4af37" : "#f27a1a"}` : "2px solid transparent",
                          outlineOffset: "2px",
                          transition: "all 0.2s",
                          boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* İsim ve Kapı No */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "12px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: "600", color: isDark ? "#a0a0b8" : "#374151", marginBottom: "4px" }}>Yazılacak Soyisim *</label>
                    <input type="text" value={doorText} onChange={(e) => { setDoorText(e.target.value.toUpperCase()); setCartError("");}}
                      placeholder="Örn: YILMAZ AİLESİ"
                      maxLength={20}
                      style={{
                        width: "100%", padding: "10px 12px", borderRadius: "8px",
                        border: cartError && !doorText.trim() ? "2px solid #ef4444" : (isDark ? "2px solid rgba(212,175,55,0.3)" : "2px solid #c9a84c"),
                        fontSize: "13px", background: isDark ? "rgba(255,255,255,0.04)" : "white", color: isDark ? "#f5f5f7" : "#1f2937", outline: "none",
                      }} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: "600", color: isDark ? "#a0a0b8" : "#374151", marginBottom: "4px" }}>Kapı Numarası *</label>
                    <input type="text" value={doorNumber} onChange={(e) => { setDoorNumber(e.target.value); setCartError("");}}
                      placeholder="Örn: 12"
                      maxLength={5}
                      style={{
                        width: "100%", padding: "10px 12px", borderRadius: "8px",
                        border: cartError && !doorNumber.trim() ? "2px solid #ef4444" : (isDark ? "2px solid rgba(212,175,55,0.3)" : "2px solid #c9a84c"),
                        fontSize: "13px", background: isDark ? "rgba(255,255,255,0.04)" : "white", color: isDark ? "#f5f5f7" : "#1f2937", outline: "none",
                      }} />
                  </div>
                </div>

              </div>

              {/* Canlı Mockup Önizleme - her zaman göster, bilgiler girildikçe güncelle */}
              {mockupReady && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key="mockup"
                  style={{
                    background: isDark ? "rgba(212,175,55,0.06)" : "#f9fafb",
                    border: isDark ? "2px solid rgba(212,175,55,0.3)" : "2px solid #e5e7eb",
                    borderRadius: "16px", padding: "20px", marginBottom: "14px",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: "11px", fontWeight: "700", color: isDark ? "#d4af37" : "#92400e", marginBottom: "14px", textTransform: "uppercase", letterSpacing: "1.5px" }}>
                    Ürün Önizlemeniz
                  </div>

                  {/* Duvar Arka Plan */}
                  <div style={{
                    background: "linear-gradient(160deg, #e8e0d4 0%, #d9d0c2 50%, #cfc5b7 100%)",
                    borderRadius: "12px", padding: selectedSize === "20x35" ? "30px 24px 36px" : "24px 20px 30px",
                    position: "relative",
                    boxShadow: "inset 0 2px 20px rgba(0,0,0,0.08)",
                    maxWidth: "360px", margin: "0 auto",
                  }}>
                    {/* İsimlik - yatay dikdörtgen, çerçeveli */}
                    <motion.div
                      key={`${selectedColor}-${selectedSize}`}
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        background: colorObj.frameBg,
                        borderRadius: "4px",
                        padding: "6px",
                        boxShadow: "0 6px 25px rgba(0,0,0,0.35), 0 2px 8px rgba(0,0,0,0.2)",
                        display: "inline-block",
                        width: "100%",
                      }}
                    >
                      {/* İç tahta */}
                      <div style={{
                        background: colorObj.boardBg,
                        borderRadius: "2px",
                        padding: selectedSize === "20x35" ? "20px 16px 18px" : selectedSize === "15x25" ? "16px 14px 14px" : "12px 10px 10px",
                        display: "flex",
                        alignItems: "stretch",
                        gap: selectedSize === "20x35" ? "14px" : "10px",
                        position: "relative",
                      }}>
                        {/* Sol: Numara + Bitki bölmesi */}
                        <div style={{
                          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end",
                          minWidth: selectedSize === "20x35" ? "52px" : selectedSize === "15x25" ? "44px" : "38px",
                          gap: "2px",
                        }}>
                          {/* Bitki */}
                          <div style={{
                            fontSize: selectedSize === "20x35" ? "28px" : selectedSize === "15x25" ? "22px" : "18px",
                            lineHeight: "1",
                            filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.3))",
                          }}>
                            🌿
                          </div>
                          {/* Numara */}
                          <div style={{
                            fontSize: selectedSize === "20x35" ? "24px" : selectedSize === "15x25" ? "20px" : "16px",
                            fontWeight: "800",
                            color: colorObj.numColor,
                            fontFamily: "'Cinzel', serif",
                            letterSpacing: "1px",
                            textShadow: `0 1px 2px rgba(0,0,0,0.4), 0 0 8px rgba(255,255,255,0.1)`,
                            lineHeight: "1",
                          }}>
                            {doorNumber}
                          </div>
                        </div>

                        {/* Dikey ayırıcı çizgi */}
                        <div style={{
                          width: "1px",
                          background: `linear-gradient(180deg, transparent 0%, ${colorObj.textColor}33 20%, ${colorObj.textColor}33 80%, transparent 100%)`,
                          alignSelf: "stretch",
                        }} />

                        {/* Sağ: Soyisim + AİLESİ */}
                        <div style={{
                          flex: 1, display: "flex", flexDirection: "column",
                          alignItems: "center", justifyContent: "center",
                          gap: selectedSize === "20x35" ? "4px" : "2px",
                        }}>
                          <div style={{
                            fontSize: selectedSize === "20x35" ? "26px" : selectedSize === "15x25" ? "21px" : "17px",
                            fontWeight: "700",
                            color: colorObj.textColor,
                            fontFamily: "'Cinzel', serif",
                            letterSpacing: selectedSize === "20x35" ? "5px" : "3px",
                            textShadow: `0 1px 3px rgba(0,0,0,0.5), 0 0 12px rgba(255,255,255,0.08)`,
                            lineHeight: "1.2",
                            wordBreak: "break-word",
                            textAlign: "center",
                          }}>
                            {doorText || "SOYİSİM"}
                          </div>
                          <div style={{
                            fontSize: selectedSize === "20x35" ? "18px" : selectedSize === "15x25" ? "15px" : "12px",
                            fontWeight: "600",
                            color: colorObj.textColor,
                            fontFamily: "'Cinzel', serif",
                            letterSpacing: selectedSize === "20x35" ? "6px" : "4px",
                            textShadow: `0 1px 3px rgba(0,0,0,0.5), 0 0 12px rgba(255,255,255,0.08)`,
                            opacity: 0.9,
                          }}>
                            AİLESİ
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    {/* Zil butonu (dekoratif - küçük) */}
                    <div style={{
                      marginTop: "14px", display: "flex", justifyContent: "center",
                    }}>
                      <div style={{
                        width: "28px", height: "38px",
                        background: colorObj.value === "siyah-altin"
                          ? "linear-gradient(145deg, #c5a44e, #8B7332)"
                          : "linear-gradient(145deg, #3a3a3a, #1a1a1a)",
                        borderRadius: "5px",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
                        border: colorObj.value === "siyah-altin"
                          ? "1.5px solid #d4af37"
                          : "1.5px solid #444",
                      }}>
                        <div style={{
                          width: "10px", height: "10px", borderRadius: "50%",
                          background: "#f5f0e8",
                          boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
                        }} />
                      </div>
                    </div>
                  </div>

                  {/* Mockup Bilgileri */}
                  <div style={{ marginTop: "14px", display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
                    <span style={{
                      fontSize: "11px", padding: "4px 10px", borderRadius: "20px",
                      background: isDark ? "rgba(212,175,55,0.1)" : "#f3f4f6",
                      color: isDark ? "#d4af37" : "#374151", fontWeight: "600",
                    }}>
                      {sizeObj.label}
                    </span>
                    <span style={{
                      fontSize: "11px", padding: "4px 10px", borderRadius: "20px",
                      background: isDark ? "rgba(212,175,55,0.1)" : "#f3f4f6",
                      color: isDark ? "#d4af37" : "#374151", fontWeight: "600",
                    }}>
                      {colorObj.label}
                    </span>
                    <span style={{
                      fontSize: "11px", padding: "4px 10px", borderRadius: "20px",
                      background: isDark ? "rgba(212,175,55,0.15)" : "#fef3c7",
                      color: isDark ? "#d4af37" : "#92400e", fontWeight: "700",
                    }}>
                      {finalPrice} TL
                    </span>
                  </div>

                  <div style={{ fontSize: "9px", color: isDark ? "#6b6b85" : "#9ca3af", marginTop: "8px" }}>
                    * Temsili görseldir, gerçek ürün farklılık gösterebilir.
                  </div>
                </motion.div>
              )}

              {/* CTA Buttons */}
              <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
                <button
                  onClick={handleAddToCart}
                  disabled={!mockupReady}
                  style={{
                    flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
                    gap: "8px",
                    background: !mockupReady
                      ? (isDark ? "rgba(255,255,255,0.08)" : "#e5e7eb")
                      : (isDark ? "linear-gradient(135deg, #d4af37, #b8941f)" : "linear-gradient(to right, #f27a1a, #e55d0a)"),
                    color: !mockupReady
                      ? (isDark ? "#6b6b85" : "#9ca3af")
                      : (isDark ? "#0a0a1a" : "white"),
                    fontWeight: "700", fontSize: "15px", padding: "14px",
                    borderRadius: "12px", border: "none",
                    cursor: mockupReady ? "pointer" : "not-allowed",
                    transition: "all 0.3s",
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  {mockupReady ? `Sepete Ekle - ${finalPrice} TL` : "Önce Ürünü Oluşturun"}
                </button>
              </div>

              {/* Features */}
              <div style={{ marginBottom: "16px" }}>
                <h3 style={{ fontSize: "14px", fontWeight: "700", color: isDark ? "#f5f5f7" : "#1f2937", marginBottom: "8px" }}>Ürün Özellikleri</h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                  {product.features.map((f) => (
                    <div key={f} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: isDark ? "#a0a0b8" : "#4b5563" }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#d4af37" : "#16a34a"} strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {f}
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust Badges */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {badges.map((b) => (
                  <span key={b} style={{
                    display: "inline-flex", alignItems: "center", gap: "4px",
                    background: isDark ? "rgba(212,175,55,0.08)" : "#f0fdf4",
                    color: isDark ? "#d4af37" : "#15803d", fontSize: "10px",
                    fontWeight: "600", padding: "4px 8px", borderRadius: "6px",
                    border: isDark ? "1px solid rgba(212,175,55,0.2)" : "1px solid #bbf7d0",
                  }}>
                    ✓ {b}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Description */}
      <section style={{ padding: "24px 0", background: isDark ? "#0d0d20" : "#f9fafb", borderTop: isDark ? "1px solid rgba(212,175,55,0.1)" : "1px solid #e5e7eb" }}>
        <Container>
          <h2 style={{ fontSize: "18px", fontWeight: "700", color: isDark ? "#f5f5f7" : "#1f2937", marginBottom: "12px" }}>Ürün Açıklaması</h2>
          <p style={{ fontSize: "13px", color: isDark ? "#a0a0b8" : "#4b5563", lineHeight: "1.7", marginBottom: "12px" }}>
            {product.description}. SheLife premium kalitede kişiye özel ahşap kapı isimliklerimiz ile evinizin girişine değer katıyoruz.
            3D kabartmalı yazı teknolojimiz ile üretilen her isimlik benzersiz bir şıklık sunar.
          </p>
          <p style={{ fontSize: "13px", color: isDark ? "#a0a0b8" : "#4b5563", lineHeight: "1.7" }}>
            İsimliğinize ailenizin soyadını, kapı numaranızı veya istediğiniz herhangi bir metni yazdırabilirsiniz.
            Ürünlerimiz suya, neme ve güneşe dayanıklı premium malzemeden üretilmektedir.
          </p>
        </Container>
      </section>

      {/* Related Products */}
      <section style={{ padding: "24px 0 40px", background: isDark ? "#0a0a1a" : "#fff" }}>
        <Container>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
            <h2 style={{ fontSize: "18px", fontWeight: "700", color: isDark ? "#f5f5f7" : "#1f2937" }}>Benzer Ürünler</h2>
            <Link href="/#urunler" style={{ fontSize: "13px", color: isDark ? "#d4af37" : "#f27a1a", fontWeight: "600", textDecoration: "none" }}>
              Tümünü Gör ›
            </Link>
          </div>
          <div
            style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}
            className="related-grid"
          >
            {relatedProducts.map((rp) => (
              <Link
                key={rp.id}
                href={`/urun/${rp.slug}`}
                style={{
                  background: isDark ? "#12122a" : "#fff", borderRadius: "10px",
                  border: isDark ? "1px solid rgba(212,175,55,0.12)" : "1px solid #e5e7eb",
                  overflow: "hidden", textDecoration: "none", color: "inherit",
                }}
              >
                <div style={{ position: "relative", aspectRatio: "1", background: isDark ? "#0f0f23" : "#f9fafb" }}>
                  <Image src={rp.image} alt={rp.name} fill className="object-cover" sizes="200px" />
                  {rp.badge && (
                    <span style={{
                      position: "absolute", bottom: "6px", left: "6px",
                      background: isDark ? "#d4af37" : "#f27a1a",
                      color: isDark ? "#0a0a1a" : "white", fontSize: "9px",
                      fontWeight: "700", padding: "2px 6px", borderRadius: "4px",
                    }}>{rp.badge}</span>
                  )}
                </div>
                <div style={{ padding: "8px" }}>
                  <div style={{ fontSize: "11px", color: isDark ? "#a0a0b8" : "#4b5563", lineHeight: "1.3", marginBottom: "4px",
                    display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
                  }}>{rp.name}</div>
                  <div style={{ display: "flex", gap: "2px", marginBottom: "4px" }}>
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} width="10" height="10" viewBox="0 0 24 24" fill={i < Math.floor(rp.rating) ? (isDark ? "#d4af37" : "#FBBF24") : (isDark ? "#2a2a3d" : "#E5E7EB")}>
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                    <span style={{ fontSize: "9px", color: isDark ? "#6b6b85" : "#9ca3af" }}>({rp.reviewCount})</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "800", color: isDark ? "#d4af37" : "#f27a1a" }}>{rp.price} TL</span>
                    <span style={{ fontSize: "10px", color: isDark ? "#6b6b85" : "#9ca3af", textDecoration: "line-through" }}>{rp.oldPrice} TL</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (min-width: 768px) {
          .product-detail-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (min-width: 640px) {
          .related-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (min-width: 1024px) {
          .related-grid { grid-template-columns: repeat(6, 1fr) !important; }
        }
      `}} />
    </>
  );
}
