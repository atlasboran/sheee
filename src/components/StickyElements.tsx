"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { mainProduct } from "@/lib/data/products";
import { useTheme } from "@/components/ThemeContext";

export default function StickyElements() {
  const [showMobileBar, setShowMobileBar] = useState(false);
  const [showWhatsApp, setShowWhatsApp] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setShowMobileBar(scrollY > 600);
      setShowWhatsApp(scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Sticky WhatsApp - Desktop */}
      <AnimatePresence>
        {showWhatsApp && (
          <motion.a
            href="https://wa.me/905416362571?text=Merhaba%2C%20kap%C4%B1%20isimli%C4%9Fi%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-[#25D366] rounded-full hidden sm:flex items-center justify-center shadow-xl shadow-green-500/30 hover:shadow-2xl hover:shadow-green-500/40 transition-shadow"
            aria-label="WhatsApp ile iletisime gec"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            <span className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-20" />
          </motion.a>
        )}
      </AnimatePresence>

      {/* Mobile Sticky Bottom Bar */}
      <AnimatePresence>
        {showMobileBar && (
          <motion.div
            initial={{ y: 150, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 150, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 sm:hidden"
          >
            <div style={{
              background: isDark ? "rgba(10, 10, 26, 0.97)" : "rgba(255, 255, 255, 0.97)",
              backdropFilter: "blur(20px)",
              borderTop: isDark ? "1px solid rgba(212, 175, 55, 0.2)" : "1px solid #e5e7eb",
              boxShadow: "0 -4px 20px rgba(0,0,0,0.1)",
              padding: "10px 16px",
              paddingBottom: "calc(10px + env(safe-area-inset-bottom))",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
            }}>
              {/* Price Area */}
              <div style={{ display: "flex", flexDirection: "column", paddingLeft: "8px" }}>
                <span style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.05em", color: isDark ? "#6b6b85" : "#6b7280", fontWeight: "600", marginBottom: "2px" }}>Ozel Fiyat</span>
                <div style={{ display: "flex", alignItems: "baseline", gap: "4px" }}>
                  <span style={{ fontSize: "20px", fontWeight: "800", color: isDark ? "#d4af37" : "#1f2937", lineHeight: "1" }}>{mainProduct.price}</span>
                  <span style={{ fontSize: "14px", fontWeight: "700", color: isDark ? "#d4af37" : "#1f2937", lineHeight: "1" }}>TL</span>
                </div>
                <span style={{ fontSize: "10px", color: isDark ? "#6b6b85" : "#9ca3af", textDecoration: "line-through", marginTop: "2px" }}>{mainProduct.oldPrice} TL</span>
              </div>

              {/* Action Buttons */}
              <div style={{ display: "flex", gap: "8px", height: "48px" }}>
                <a
                  href="#siparis"
                  style={{
                    display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                    background: isDark ? "linear-gradient(135deg, #d4af37, #b8941f)" : "linear-gradient(135deg, #1f2937 0%, #000000 100%)",
                    color: isDark ? "#0a0a1a" : "white",
                    paddingLeft: "24px", paddingRight: "24px",
                    borderRadius: "12px", fontWeight: "700", fontSize: "14px",
                    textDecoration: "none",
                    boxShadow: isDark ? "0 4px 12px rgba(212,175,55,0.3)" : "0 4px 12px rgba(0,0,0,0.2)",
                  }}
                >
                  Siparisi Tamamla
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </a>

                <a
                  href="https://wa.me/905416362571?text=Merhaba%2C%20sipari%C5%9F%20vermek%20istiyorum."
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: "48px", display: "flex", alignItems: "center", justifyContent: "center",
                    background: "linear-gradient(135deg, #25D366, #1da851)",
                    color: "white", borderRadius: "12px",
                    boxShadow: "0 4px 12px rgba(37,211,102,0.3)",
                  }}
                  aria-label="WhatsApp"
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
