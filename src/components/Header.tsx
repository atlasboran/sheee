"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@/components/Container";
import { siteInfo, products } from "@/lib/data/products";
import { useTheme } from "@/components/ThemeContext";
import { useCart } from "@/components/CartContext";
import { useAuth } from "@/components/AuthContext";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [mobileSearchQuery, setMobileSearchQuery] = useState("");
  const searchRef = useRef<HTMLDivElement>(null);
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const { totalItems, items, totalPrice, removeFromCart, clearCart, isCartOpen, openCart, closeCart } = useCart();
  const { addOrder, user } = useAuth();
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowResults(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredProducts = searchQuery.length > 0
    ? products.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 6)
    : products.slice(0, 4);

  const mobileFilteredProducts = mobileSearchQuery.length > 0
    ? products.filter((p) =>
        p.name.toLowerCase().includes(mobileSearchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(mobileSearchQuery.toLowerCase())
      ).slice(0, 6)
    : [];

  const categories = [
    { label: "Tum Urunler", href: "/#urunler", hot: false },
    { label: "Kapi Susu", href: "/#urunler", hot: true },
    { label: "Kapi Onu Aksesuar", href: "/kategori/kapi-onu-aksesuar" },
    { label: "Masa Saati", href: "/kategori/masa-saati" },
    { label: "Bardak Altligi", href: "/kategori/bardak-altligi" },
    { label: "Duvar Saati", href: "/kategori/duvar-saati" },
    { label: "Bebek Hediyelik", href: "/kategori/bebek-hediyelik" },
    { label: "Duvar Dekorasyon", href: "/kategori/duvar-dekorasyon" },
    { label: "Parti Malzemeleri", href: "/kategori/parti-malzemeleri" },
  ];

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        .sh-hamburger { display: none !important; }
        .sh-mobile-search { display: none !important; }
        .sh-logo-wrap { height: 70px; width: 280px; }
        .sh-logo-img { width: 280px !important; height: 70px !important; }
        .sh-categories {
          display: flex !important;
          overflow-x: auto;
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
        }
        .sh-categories::-webkit-scrollbar { display: none; }

        @media (max-width: 767px) {
          .sh-topbar { display: none !important; }
          .sh-desktop-search { display: none !important; }
          .sh-hamburger { display: flex !important; }
          .sh-mobile-search { display: block !important; }
          .sh-action-text { display: none !important; }
          .sh-logo-wrap { height: 45px; width: 160px; }
          .sh-logo-img { width: 160px !important; height: 45px !important; }
          .sh-header-main { padding: 4px 0 !important; }
          .sh-cat-item { padding: 6px 10px !important; font-size: 11px !important; }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .sh-logo-wrap { height: 55px; width: 220px; }
          .sh-logo-img { width: 220px !important; height: 55px !important; }
        }
      `}} />

      <header
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
          background: isDark
            ? (isScrolled ? "rgba(10, 10, 26, 0.95)" : "rgba(10, 10, 26, 0.85)")
            : "white",
          backdropFilter: isDark ? "blur(20px) saturate(1.2)" : undefined,
          boxShadow: !isDark && isScrolled ? "0 2px 8px rgba(0,0,0,0.08)" : "none",
          borderBottom: isDark
            ? (isScrolled ? "1px solid rgba(212, 175, 55, 0.15)" : "1px solid rgba(255,255,255,0.05)")
            : "none",
          transition: "all 0.3s ease",
        }}
      >
        {/* Top Bar */}
        <div className="sh-topbar" style={{
          background: isDark ? "rgba(212, 175, 55, 0.06)" : "#f5f5f5",
          padding: "3px 0",
          borderBottom: isDark ? "1px solid rgba(212, 175, 55, 0.1)" : "1px solid #e5e7eb",
        }}>
          <Container>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                {[
                  { icon: <><rect x="1" y="3" width="15" height="13" rx="2" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></>, text: "Ucretsiz Kargo" },
                  { icon: <><rect x="1" y="4" width="22" height="16" rx="2" /><line x1="1" y1="10" x2="23" y2="10" /></>, text: "Kapida Odeme" },
                  { icon: <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />, text: "Ayni Gun Kargo" },
                ].map((item) => (
                  <span key={item.text} style={{ fontSize: "11px", color: isDark ? "rgba(212,175,55,0.8)" : "#6b7280", display: "flex", alignItems: "center", gap: "4px" }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#d4af37" : "#10b981"} strokeWidth="2">{item.icon}</svg>
                    {item.text}
                  </span>
                ))}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <a href={`tel:${siteInfo.phone}`} style={{ fontSize: "11px", color: isDark ? "#a0a0b8" : "#6b7280", textDecoration: "none", display: "flex", alignItems: "center", gap: "4px" }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#a0a0b8" : "#6b7280"} strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.8.3 1.56.52 2.29a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.73.22 1.5.4 2.29.52A2 2 0 0 1 22 16.92z" /></svg>
                  {siteInfo.phone}
                </a>
                <a href={siteInfo.instagramUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: "11px", color: isDark ? "#a0a0b8" : "#6b7280", textDecoration: "none", display: "flex", alignItems: "center", gap: "4px" }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#a0a0b8" : "#6b7280"} strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                  @{siteInfo.instagram}
                </a>
                <span style={{ fontSize: "11px", color: isDark ? "#d4af37" : "#f27a1a", fontWeight: "600", display: "flex", alignItems: "center", gap: "4px" }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill={isDark ? "#d4af37" : "#f27a1a"}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                  4.9/5 Puan
                </span>
              </div>
            </div>
          </Container>
        </div>

        {/* Main Header */}
        <div className="sh-header-main" style={{
          padding: "6px 0",
          borderBottom: isDark ? "1px solid rgba(255,255,255,0.04)" : "1px solid #e5e7eb",
        }}>
          <Container>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              {/* Mobile Hamburger */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="sh-hamburger"
                style={{
                  background: isDark ? "rgba(212,175,55,0.08)" : "rgba(242,122,26,0.06)",
                  border: isDark ? "1px solid rgba(212,175,55,0.15)" : "1px solid rgba(242,122,26,0.15)",
                  borderRadius: "10px",
                  cursor: "pointer",
                  padding: "8px",
                  width: "40px", height: "40px",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  transition: "all 0.3s ease",
                }}
                aria-label="Menu"
              >
                <div style={{ width: "20px", height: "14px", position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <span style={{
                    display: "block", width: isMobileMenuOpen ? "20px" : "20px", height: "2px", borderRadius: "2px",
                    background: isDark ? "#d4af37" : "#f27a1a",
                    transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
                    transform: isMobileMenuOpen ? "translateY(6px) rotate(45deg)" : "none",
                  }} />
                  <span style={{
                    display: "block", width: "14px", height: "2px", borderRadius: "2px",
                    background: isDark ? "#d4af37" : "#f27a1a",
                    transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
                    opacity: isMobileMenuOpen ? 0 : 1,
                    transform: isMobileMenuOpen ? "translateX(-10px)" : "none",
                  }} />
                  <span style={{
                    display: "block", width: isMobileMenuOpen ? "20px" : "16px", height: "2px", borderRadius: "2px",
                    background: isDark ? "#d4af37" : "#f27a1a",
                    transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)",
                    transform: isMobileMenuOpen ? "translateY(-6px) rotate(-45deg)" : "none",
                  }} />
                </div>
              </button>

              {/* Logo */}
              <Link href="/" style={{ display: "flex", alignItems: "center", textDecoration: "none", flexShrink: 0 }}>
                <div className="sh-logo-wrap">
                  <Image src={isDark ? "/logo-white.png" : "/logo.png"} alt="SheLife Logo" width={240} height={80}
                    className="sh-logo-img"
                    style={{ objectFit: "contain", objectPosition: "left center" }}
                    priority
                  />
                </div>
              </Link>

              {/* Search Bar - Desktop */}
              <div ref={searchRef} className="sh-desktop-search" style={{ flex: 1, position: "relative", maxWidth: "560px" }}>
                <div style={{
                  display: "flex", alignItems: "center", width: "100%",
                  background: isDark ? "rgba(255,255,255,0.05)" : "#f5f5f5",
                  borderRadius: isDark ? "12px" : "8px",
                  border: showResults
                    ? (isDark ? "1px solid rgba(212,175,55,0.5)" : "1px solid #f27a1a")
                    : (isDark ? "1px solid rgba(255,255,255,0.08)" : "1px solid #e5e7eb"),
                  overflow: "hidden", transition: "all 0.3s",
                }}>
                  <div style={{ padding: "0 12px", display: "flex", alignItems: "center" }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#6b6b85" : "#9ca3af"} strokeWidth="2">
                      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                  </div>
                  <input
                    type="text" placeholder="Urun, kategori veya model ara..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setShowResults(true)}
                    style={{ flex: 1, padding: "10px 0", background: "transparent", border: "none", outline: "none", fontSize: "13px", color: isDark ? "#f5f5f7" : "#1f2937" }}
                  />
                  {searchQuery && (
                    <button onClick={() => { setSearchQuery(""); setShowResults(false); }}
                      style={{ padding: "0 10px", background: "none", border: "none", cursor: "pointer", color: isDark ? "#6b6b85" : "#9ca3af", fontSize: "16px" }}>&#10005;</button>
                  )}
                </div>
                {/* Search Results Dropdown */}
                {showResults && (
                  <div style={{
                    position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0,
                    background: isDark ? "rgba(15, 15, 35, 0.98)" : "white",
                    borderRadius: "10px",
                    border: isDark ? "1px solid rgba(212,175,55,0.2)" : "1px solid #e5e7eb",
                    boxShadow: isDark ? "0 12px 40px rgba(0,0,0,0.5)" : "0 12px 40px rgba(0,0,0,0.15)",
                    zIndex: 100, overflow: "hidden",
                    backdropFilter: isDark ? "blur(20px)" : undefined,
                  }}>
                    {searchQuery.length === 0 && (
                      <div style={{ padding: "10px 14px", fontSize: "11px", color: isDark ? "#6b6b85" : "#9ca3af", fontWeight: "600" }}>Populer Aramalar</div>
                    )}
                    {filteredProducts.length > 0 ? filteredProducts.map((p) => (
                      <Link key={p.id} href={`/urun/${p.slug}`}
                        onClick={() => { setShowResults(false); setSearchQuery(""); }}
                        style={{
                          display: "flex", alignItems: "center", gap: "10px",
                          padding: "8px 14px", textDecoration: "none",
                          borderBottom: isDark ? "1px solid rgba(255,255,255,0.04)" : "1px solid #f3f4f6",
                        }}>
                        <div style={{ width: "40px", height: "40px", borderRadius: "6px", overflow: "hidden", flexShrink: 0, position: "relative" }}>
                          <Image src={p.image} alt={p.name} fill style={{ objectFit: "cover" }} sizes="40px" />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: "12px", fontWeight: "500", color: isDark ? "#f5f5f7" : "#1f2937", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</div>
                          <div style={{ fontSize: "11px", color: isDark ? "#d4af37" : "#f27a1a", fontWeight: "700" }}>{p.price} TL</div>
                        </div>
                      </Link>
                    )) : (
                      <div style={{ padding: "16px", textAlign: "center", fontSize: "12px", color: isDark ? "#6b6b85" : "#9ca3af" }}>Sonuc bulunamadi</div>
                    )}
                  </div>
                )}
              </div>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="theme-toggle"
                aria-label="Tema Degistir"
                title={isDark ? "Aydinlik Mod" : "Karanlik Mod"}
              >
                <div className="theme-toggle-knob">
                  {isDark ? (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="#d4af37" stroke="none"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
                  ) : (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#f27a1a" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
                  )}
                </div>
              </button>

              {/* Right Actions */}
              <div style={{ display: "flex", alignItems: "center", gap: "4px", flexShrink: 0 }}>
                <Link href="/giris-yap"
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", textDecoration: "none", padding: "4px 8px" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#a0a0b8" : "#4b5563"} strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                  <span className="sh-action-text" style={{ fontSize: "9px", color: isDark ? "#6b6b85" : "#6b7280" }}>Giris Yap</span>
                </Link>
                <Link href="/#yorumlar"
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", textDecoration: "none", padding: "4px 8px" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#a0a0b8" : "#4b5563"} strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                  <span className="sh-action-text" style={{ fontSize: "9px", color: isDark ? "#6b6b85" : "#6b7280" }}>Yorumlar</span>
                </Link>
                <button onClick={openCart}
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", padding: "4px 8px", position: "relative", background: "none", border: "none", cursor: "pointer" }}>
                  <div style={{ position: "relative" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#a0a0b8" : "#4b5563"} strokeWidth="2">
                      <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                    </svg>
                    {totalItems > 0 && (
                      <span style={{
                        position: "absolute", top: "-4px", right: "-6px",
                        background: isDark ? "#d4af37" : "#f27a1a", color: isDark ? "#0a0a1a" : "white", fontSize: "8px",
                        fontWeight: "700", width: "16px", height: "16px",
                        borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                      }}>{totalItems}</span>
                    )}
                  </div>
                  <span className="sh-action-text" style={{ fontSize: "9px", color: isDark ? "#6b6b85" : "#6b7280" }}>Sepetim</span>
                </button>
              </div>
            </div>

            {/* Mobile Search */}
            <div className="sh-mobile-search" style={{ marginTop: "8px", position: "relative" }}>
              <div style={{
                display: "flex", alignItems: "center", width: "100%",
                background: isDark ? "rgba(255,255,255,0.05)" : "#f5f5f5",
                borderRadius: "8px",
                border: mobileSearchQuery.length > 0
                  ? (isDark ? "1px solid rgba(212,175,55,0.5)" : "1px solid #f27a1a")
                  : (isDark ? "1px solid rgba(212,175,55,0.1)" : "1px solid #e5e7eb"),
                padding: "0 12px",
                transition: "all 0.3s",
              }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#6b6b85" : "#9ca3af"} strokeWidth="2">
                  <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input type="text" placeholder="Urun ara..."
                  value={mobileSearchQuery}
                  onChange={(e) => setMobileSearchQuery(e.target.value)}
                  style={{ flex: 1, padding: "10px 8px", background: "transparent", border: "none", outline: "none", fontSize: "13px", color: isDark ? "#f5f5f7" : "#1f2937" }}
                />
                {mobileSearchQuery && (
                  <button onClick={() => setMobileSearchQuery("")}
                    style={{ padding: "0 4px", background: "none", border: "none", cursor: "pointer", color: isDark ? "#6b6b85" : "#9ca3af", fontSize: "16px" }}>&#10005;</button>
                )}
              </div>
              {/* Mobile Search Results */}
              {mobileSearchQuery.length > 0 && (
                <div style={{
                  position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0,
                  background: isDark ? "rgba(15, 15, 35, 0.98)" : "white",
                  borderRadius: "10px",
                  border: isDark ? "1px solid rgba(212,175,55,0.2)" : "1px solid #e5e7eb",
                  boxShadow: isDark ? "0 12px 40px rgba(0,0,0,0.5)" : "0 12px 40px rgba(0,0,0,0.15)",
                  zIndex: 100, overflow: "hidden", maxHeight: "300px", overflowY: "auto",
                  backdropFilter: isDark ? "blur(20px)" : undefined,
                }}>
                  {mobileFilteredProducts.length > 0 ? mobileFilteredProducts.map((p) => (
                    <Link key={p.id} href={`/urun/${p.slug}`}
                      onClick={() => setMobileSearchQuery("")}
                      style={{
                        display: "flex", alignItems: "center", gap: "10px",
                        padding: "10px 14px", textDecoration: "none",
                        borderBottom: isDark ? "1px solid rgba(255,255,255,0.04)" : "1px solid #f3f4f6",
                      }}>
                      <div style={{ width: "40px", height: "40px", borderRadius: "6px", overflow: "hidden", flexShrink: 0, position: "relative" }}>
                        <Image src={p.image} alt={p.name} fill style={{ objectFit: "cover" }} sizes="40px" />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: "12px", fontWeight: "500", color: isDark ? "#f5f5f7" : "#1f2937", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</div>
                        <div style={{ fontSize: "11px", color: isDark ? "#d4af37" : "#f27a1a", fontWeight: "700" }}>{p.price} TL</div>
                      </div>
                    </Link>
                  )) : (
                    <div style={{ padding: "16px", textAlign: "center", fontSize: "12px", color: isDark ? "#6b6b85" : "#9ca3af" }}>Sonuc bulunamadi</div>
                  )}
                </div>
              )}
            </div>
          </Container>
        </div>

        {/* Category Bar */}
        <div style={{
          borderBottom: isDark ? "1px solid rgba(255,255,255,0.04)" : "1px solid #e5e7eb",
          background: isDark ? "rgba(10,10,26,0.6)" : "white",
        }}>
          <Container>
            <div className="sh-categories" style={{ display: "flex", alignItems: "center", gap: "0" }}>
              {categories.map((cat) => (
                <Link key={cat.label} href={cat.href}
                  className="sh-cat-item"
                  style={{
                    display: "flex", alignItems: "center", gap: "4px",
                    padding: "8px 14px", fontSize: "12px", fontWeight: "500",
                    color: cat.hot ? (isDark ? "#d4af37" : "#f27a1a") : (isDark ? "#a0a0b8" : "#4b5563"),
                    textDecoration: "none", whiteSpace: "nowrap",
                    borderBottom: "2px solid transparent",
                    transition: "all 0.2s", flexShrink: 0,
                  }}>
                  {cat.label}
                  {cat.hot && (
                    <span style={{
                      background: isDark ? "linear-gradient(135deg, #d4af37, #b8941f)" : "#f27a1a",
                      color: isDark ? "#0a0a1a" : "white",
                      fontSize: "8px", fontWeight: "700", padding: "1px 4px", borderRadius: "3px",
                    }}>HOT</span>
                  )}
                </Link>
              ))}
            </div>
          </Container>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                onClick={() => setIsMobileMenuOpen(false)}
                style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)", zIndex: 39 }}
              />
              <motion.div
                initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                style={{
                  position: "absolute", top: "100%", left: "12px", right: "12px",
                  background: isDark ? "rgba(15,15,35,0.98)" : "white",
                  borderRadius: "16px",
                  border: isDark ? "1px solid rgba(212,175,55,0.15)" : "1px solid #e5e7eb",
                  boxShadow: isDark ? "0 20px 60px rgba(0,0,0,0.5)" : "0 20px 60px rgba(0,0,0,0.15)",
                  padding: "20px", zIndex: 40,
                  backdropFilter: isDark ? "blur(20px)" : undefined,
                  marginTop: "8px",
                }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  {[
                    { label: "Ana Sayfa", href: "/", icon: <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></> },
                    { label: "Tum Urunler", href: "/#urunler", icon: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></> },
                    { label: "Yorumlar", href: "/#yorumlar", icon: <><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></> },
                    { label: "SSS", href: "/#sss", icon: <><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></> },
                    { label: "Giris Yap", href: "/giris-yap", icon: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></> },
                  ].map((link, idx) => (
                    <motion.div key={link.label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.05 }}>
                      <Link href={link.href} onClick={() => setIsMobileMenuOpen(false)}
                        style={{
                          display: "flex", alignItems: "center", gap: "12px",
                          padding: "14px 16px", fontSize: "15px", fontWeight: "600",
                          color: isDark ? "#f5f5f7" : "#1f2937",
                          textDecoration: "none", borderRadius: "12px",
                          transition: "background 0.2s",
                        }}>
                        <div style={{
                          width: "36px", height: "36px", borderRadius: "10px",
                          background: isDark ? "rgba(212,175,55,0.08)" : "rgba(242,122,26,0.06)",
                          border: isDark ? "1px solid rgba(212,175,55,0.12)" : "1px solid rgba(242,122,26,0.1)",
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#d4af37" : "#f27a1a"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            {link.icon}
                          </svg>
                        </div>
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* Divider */}
                <div style={{ height: "1px", background: isDark ? "rgba(255,255,255,0.06)" : "#f3f4f6", margin: "12px 0" }} />

                {/* Legal Links */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", padding: "0 16px", marginBottom: "8px" }}>
                  {[
                    { label: "Gizlilik Politikasi", href: "/gizlilik-politikasi" },
                    { label: "Kullanim Kosullari", href: "/kullanim-kosullari" },
                    { label: "KVKK", href: "/kvkk" },
                    { label: "Iptal & Iade", href: "/iptal-iade" },
                  ].map((link) => (
                    <Link key={link.label} href={link.href} onClick={() => setIsMobileMenuOpen(false)}
                      style={{
                        fontSize: "11px", fontWeight: "500",
                        color: isDark ? "#6b6b85" : "#9ca3af",
                        textDecoration: "none",
                        padding: "5px 10px", borderRadius: "8px",
                        background: isDark ? "rgba(255,255,255,0.03)" : "#f9fafb",
                        border: isDark ? "1px solid rgba(255,255,255,0.05)" : "1px solid #f3f4f6",
                      }}>
                      {link.label}
                    </Link>
                  ))}
                </div>

                {/* Divider */}
                <div style={{ height: "1px", background: isDark ? "rgba(255,255,255,0.06)" : "#f3f4f6", margin: "4px 0 8px" }} />

                {/* Contact Info */}
                <a href={`tel:${siteInfo.phone}`} style={{
                  display: "flex", alignItems: "center", gap: "12px",
                  padding: "12px 16px", fontSize: "14px", fontWeight: "500",
                  color: isDark ? "#a0a0b8" : "#4b5563",
                  textDecoration: "none", borderRadius: "12px",
                }}>
                  <div style={{
                    width: "36px", height: "36px", borderRadius: "10px",
                    background: isDark ? "rgba(160,160,184,0.08)" : "rgba(107,114,128,0.06)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#a0a0b8" : "#6b7280"} strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.8.3 1.56.52 2.29a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.73.22 1.5.4 2.29.52A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  {siteInfo.phone}
                </a>

                {/* WhatsApp Button */}
                <motion.a
                  href={`https://wa.me/${siteInfo.whatsapp}`} target="_blank" rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "center", gap: "10px",
                    background: "linear-gradient(135deg, #25D366, #1da851)",
                    color: "white", fontWeight: "700", fontSize: "15px",
                    padding: "14px", borderRadius: "14px", textDecoration: "none", marginTop: "8px",
                    boxShadow: "0 6px 20px rgba(37,211,102,0.3)",
                  }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp ile Siparis Ver
                </motion.a>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={closeCart}
              style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)", zIndex: 200 }}
            />
            <motion.div
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              style={{
                position: "fixed", top: 0, right: 0, bottom: 0, width: "100%", maxWidth: "420px",
                background: isDark ? "#0f0f23" : "white", zIndex: 201,
                display: "flex", flexDirection: "column",
                boxShadow: "-10px 0 40px rgba(0,0,0,0.2)",
                borderLeft: isDark ? "1px solid rgba(212,175,55,0.1)" : "1px solid #e5e7eb",
              }}
            >
              {/* Cart Header */}
              <div style={{
                padding: "20px 24px", display: "flex", alignItems: "center", justifyContent: "space-between",
                borderBottom: isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid #f3f4f6",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#d4af37" : "#f27a1a"} strokeWidth="2">
                    <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                  </svg>
                  <h3 style={{ fontSize: "18px", fontWeight: "700", color: isDark ? "#f5f5f7" : "#1f2937" }}>
                    Sepetim <span style={{ fontSize: "14px", fontWeight: "500", color: isDark ? "#6b6b85" : "#9ca3af" }}>({totalItems})</span>
                  </h3>
                </div>
                <button onClick={closeCart} style={{
                  width: "36px", height: "36px", borderRadius: "50%",
                  border: isDark ? "1px solid rgba(255,255,255,0.08)" : "1px solid #e5e7eb",
                  background: isDark ? "rgba(255,255,255,0.04)" : "#f9fafb",
                  cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#a0a0b8" : "#6b7280"} strokeWidth="2.5" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              {/* Cart Items */}
              <div style={{ flex: 1, overflow: "auto", padding: "16px 24px" }}>
                {items.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "48px 0" }}>
                    <div style={{ fontSize: "48px", marginBottom: "16px", opacity: 0.5 }}>&#128722;</div>
                    <p style={{ fontSize: "15px", fontWeight: "600", color: isDark ? "#f5f5f7" : "#1f2937", marginBottom: "4px" }}>Sepetiniz bos</p>
                    <p style={{ fontSize: "12px", color: isDark ? "#6b6b85" : "#6b7280", marginBottom: "20px" }}>Urunleri kesfedip sepetinize ekleyin</p>
                    <Link href="/#urunler" onClick={closeCart} style={{
                      display: "inline-flex", alignItems: "center", gap: "6px",
                      padding: "12px 24px", borderRadius: "10px",
                      background: isDark ? "linear-gradient(135deg, #d4af37, #b8941f)" : "linear-gradient(135deg, #f27a1a, #e55d0a)",
                      color: isDark ? "#0a0a1a" : "white", fontWeight: "700", fontSize: "13px", textDecoration: "none",
                    }}>
                      Urunlere Goz At
                    </Link>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {items.map((item) => (
                      <div key={`${item.product.id}-${item.doorText}`} style={{
                        display: "flex", gap: "12px", padding: "14px",
                        background: isDark ? "rgba(255,255,255,0.03)" : "#f9fafb",
                        borderRadius: "14px",
                        border: isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid #f3f4f6",
                      }}>
                        <div style={{
                          position: "relative", width: "64px", height: "64px", borderRadius: "10px",
                          overflow: "hidden", flexShrink: 0,
                          border: isDark ? "1px solid rgba(212,175,55,0.15)" : "1px solid #e5e7eb",
                        }}>
                          <Image src={item.product.image} alt={item.product.name} fill className="object-cover" sizes="64px" />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: "13px", fontWeight: "600", color: isDark ? "#f5f5f7" : "#1f2937", marginBottom: "4px", lineHeight: "1.3" }}>
                            {item.product.name}
                          </div>
                          <div style={{ fontSize: "11px", color: isDark ? "#6b6b85" : "#6b7280", marginBottom: "6px" }}>
                            Isimlik: <strong style={{ color: isDark ? "#d4af37" : "#f27a1a" }}>{item.doorText}</strong> | No: {item.doorNumber}
                            {item.selectedSize && <><br />Boyut: {item.selectedSize} | Renk: {item.selectedColor}</>}
                          </div>
                          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                            <span style={{ fontSize: "16px", fontWeight: "800", color: isDark ? "#d4af37" : "#f27a1a" }}>{item.product.price} TL</span>
                            <button onClick={() => removeFromCart(item.product.id)} style={{
                              padding: "4px 10px", borderRadius: "6px", fontSize: "11px", fontWeight: "600",
                              background: isDark ? "rgba(239,68,68,0.1)" : "#fef2f2",
                              color: "#ef4444", border: isDark ? "1px solid rgba(239,68,68,0.2)" : "1px solid #fecaca",
                              cursor: "pointer",
                            }}>
                              Kaldir
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Cart Footer */}
              {items.length > 0 && !orderSuccess && (
                <div style={{
                  padding: "20px 24px",
                  borderTop: isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid #f3f4f6",
                  background: isDark ? "rgba(0,0,0,0.2)" : "#fafafa",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                    <span style={{ fontSize: "13px", color: isDark ? "#a0a0b8" : "#6b7280" }}>Kargo</span>
                    <span style={{ fontSize: "13px", fontWeight: "600", color: isDark ? "#34d399" : "#059669" }}>Ucretsiz</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                    <span style={{ fontSize: "15px", fontWeight: "700", color: isDark ? "#f5f5f7" : "#1f2937" }}>Toplam</span>
                    <span style={{ fontSize: "22px", fontWeight: "800", color: isDark ? "#d4af37" : "#f27a1a" }}>{totalPrice} TL</span>
                  </div>
                  <button
                    onClick={() => {
                      // Save each cart item as an order
                      for (const item of items) {
                        addOrder({
                          productName: item.product.name,
                          productImage: item.product.image,
                          price: item.product.price,
                          doorText: item.doorText,
                          doorNumber: item.doorNumber,
                          address: user?.address || "",
                          city: user?.city || "",
                        });
                      }
                      // Also save to generic orders for admin (guest users)
                      if (!user) {
                        const existingOrders = JSON.parse(localStorage.getItem("shelife-orders") || "[]");
                        const newOrders = items.map((item) => ({
                          id: Date.now().toString() + Math.random().toString(36).slice(2, 6),
                          productName: item.product.name,
                          productImage: item.product.image,
                          price: item.product.price,
                          doorText: item.doorText,
                          doorNumber: item.doorNumber,
                          selectedSize: item.selectedSize || "",
                          selectedColor: item.selectedColor || "",
                          status: "hazirlaniyor" as const,
                          date: new Date().toISOString(),
                          address: "",
                          city: "",
                          userName: "Misafir",
                          userEmail: "",
                        }));
                        localStorage.setItem("shelife-orders", JSON.stringify([...newOrders, ...existingOrders]));
                      }
                      setOrderSuccess(true);
                      clearCart();
                    }}
                    style={{
                      width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                      padding: "14px", borderRadius: "12px",
                      background: isDark ? "linear-gradient(135deg, #d4af37, #b8941f)" : "linear-gradient(135deg, #f27a1a, #e55d0a)",
                      color: isDark ? "#0a0a1a" : "white",
                      fontWeight: "700", fontSize: "15px",
                      border: "none", cursor: "pointer",
                      boxShadow: isDark ? "0 4px 14px rgba(212,175,55,0.3)" : "0 4px 14px rgba(242,122,26,0.3)",
                    }}
                  >
                    Siparis Ver ({totalItems} urun)
                  </button>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "14px", marginTop: "10px" }}>
                    {["&#128274; Guvenli", "&#128666; Ucretsiz Kargo", "&#128179; Kapida Odeme"].map((b) => (
                      <span key={b} style={{ fontSize: "10px", color: isDark ? "#6b6b85" : "#9ca3af" }} dangerouslySetInnerHTML={{ __html: b }} />
                    ))}
                  </div>
                </div>
              )}

              {/* Order Success State */}
              {orderSuccess && (
                <div style={{
                  padding: "40px 24px", textAlign: "center",
                  borderTop: isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid #f3f4f6",
                  background: isDark ? "rgba(0,0,0,0.2)" : "#fafafa",
                }}>
                  <div style={{
                    width: "64px", height: "64px", borderRadius: "50%", margin: "0 auto 16px",
                    background: isDark ? "rgba(52,211,153,0.1)" : "rgba(16,185,129,0.1)",
                    border: isDark ? "2px solid rgba(52,211,153,0.3)" : "2px solid rgba(16,185,129,0.3)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#34d399" : "#059669"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: "700", color: isDark ? "#f5f5f7" : "#1f2937", marginBottom: "6px" }}>
                    Siparisiniz Alindi!
                  </h3>
                  <p style={{ fontSize: "13px", color: isDark ? "#a0a0b8" : "#6b7280", marginBottom: "20px", lineHeight: "1.5" }}>
                    Siparisiniz basariyla olusturuldu. Hesabim &gt; Siparislerim sayfasindan takip edebilirsiniz.
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <Link href="/hesabim/siparislerim" onClick={() => { closeCart(); setOrderSuccess(false); }}
                      style={{
                        display: "flex", alignItems: "center", justifyContent: "center", gap: "6px",
                        padding: "12px", borderRadius: "10px",
                        background: isDark ? "linear-gradient(135deg, #d4af37, #b8941f)" : "linear-gradient(135deg, #f27a1a, #e55d0a)",
                        color: isDark ? "#0a0a1a" : "white", fontWeight: "700", fontSize: "13px", textDecoration: "none",
                      }}>
                      Siparislerimi Gor
                    </Link>
                    <button onClick={() => { closeCart(); setOrderSuccess(false); }}
                      style={{
                        padding: "10px", borderRadius: "10px", fontSize: "13px", fontWeight: "600",
                        background: "transparent",
                        color: isDark ? "#a0a0b8" : "#6b7280",
                        border: isDark ? "1px solid rgba(255,255,255,0.08)" : "1px solid #e5e7eb",
                        cursor: "pointer",
                      }}>
                      Kapat
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
