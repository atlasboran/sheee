"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { reviews } from "@/lib/data/products";
import Container from "@/components/Container";
import { useTheme } from "@/components/ThemeContext";

export default function ReviewsSection() {
  const [showAll, setShowAll] = useState(false);
  const displayedReviews = showAll ? reviews : reviews.slice(0, 3);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section id="yorumlar" style={{ padding: "2rem 0 3rem", background: isDark ? "#0f0f23" : "#f9fafb" }}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          style={{ textAlign: "center", marginBottom: "1.5rem" }}
        >
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.25rem, 3vw, 1.75rem)",
            fontWeight: "700",
            color: isDark ? "#f5f5f7" : "#1f2937",
            marginBottom: "4px",
          }}>
            Musterilerimiz <span style={{ color: isDark ? "#d4af37" : "#f27a1a" }}>Ne Diyor?</span>
          </h2>

          <div style={{
            display: "inline-flex", alignItems: "center", gap: "12px",
            background: isDark ? "rgba(18,18,42,0.8)" : "white",
            padding: "8px 16px", borderRadius: "12px",
            border: isDark ? "1px solid rgba(212,175,55,0.15)" : "1px solid #e5e7eb",
            marginTop: "8px",
          }}>
            <div style={{ display: "flex", gap: "2px" }}>
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={isDark ? "#d4af37" : "#FBBF24"}>
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <span style={{ fontSize: "13px", fontWeight: "700", color: isDark ? "#f5f5f7" : "#1f2937" }}>4.9</span>
            <span style={{ fontSize: "11px", color: isDark ? "#6b6b85" : "#6b7280" }}>847 degerlendirme</span>
          </div>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(1, 1fr)", gap: "10px" }} className="reviews-grid">
          <AnimatePresence mode="popLayout">
            {displayedReviews.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
                layout
                style={{
                  background: isDark ? "rgba(18, 18, 42, 0.7)" : "rgba(255, 255, 255, 0.7)",
                  backdropFilter: "blur(12px)",
                  borderRadius: "16px",
                  padding: "16px",
                  border: isDark ? "1px solid rgba(212, 175, 55, 0.1)" : "1px solid rgba(255, 255, 255, 0.8)",
                  boxShadow: isDark ? "0 8px 32px rgba(0, 0, 0, 0.2)" : "0 8px 32px rgba(0, 0, 0, 0.04)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{
                      width: "40px", height: "40px", borderRadius: "50%",
                      background: isDark ? "linear-gradient(135deg, #d4af37, #8b6914)" : "linear-gradient(135deg, #f27a1a, #e55d0a)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: isDark ? "#0a0a1a" : "white",
                      fontSize: "14px", fontWeight: "700",
                      boxShadow: isDark ? "0 4px 10px rgba(212,175,55,0.3)" : "0 4px 10px rgba(242,122,26,0.3)"
                    }}>
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <div style={{ fontSize: "14px", fontWeight: "700", color: isDark ? "#f5f5f7" : "#1f2937" }}>{review.name}</div>
                      <div style={{ fontSize: "11px", color: isDark ? "#6b6b85" : "#6b7280" }}>{review.city} &bull; {review.date}</div>
                    </div>
                  </div>
                  {review.verified && (
                    <div style={{
                      display: "flex", alignItems: "center", gap: "4px",
                      background: isDark ? "rgba(52,211,153,0.1)" : "rgba(37, 211, 102, 0.08)",
                      color: isDark ? "#34d399" : "#16a34a",
                      fontSize: "10px", fontWeight: "700",
                      padding: "4px 8px", borderRadius: "8px",
                      border: isDark ? "1px solid rgba(52,211,153,0.2)" : "1px solid rgba(37, 211, 102, 0.15)"
                    }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      Urunu Satin Aldi
                    </div>
                  )}
                </div>

                <div style={{ display: "flex", gap: "3px", marginBottom: "8px" }}>
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} width="14" height="14" viewBox="0 0 24 24" fill={j < review.rating ? (isDark ? "#d4af37" : "#FBBF24") : (isDark ? "#2a2a4a" : "#E5E7EB")}>
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                <p style={{ fontSize: "13px", color: isDark ? "#a0a0b8" : "#4b5563", lineHeight: "1.6", fontWeight: "500" }}>
                  &ldquo;{review.text}&rdquo;
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {reviews.length > 3 && (
          <div style={{ textAlign: "center", marginTop: "16px" }}>
            <button
              onClick={() => setShowAll(!showAll)}
              style={{
                display: "inline-flex", alignItems: "center", gap: "6px",
                background: isDark ? "rgba(18,18,42,0.8)" : "white",
                color: isDark ? "#d4af37" : "#374151",
                fontSize: "12px", fontWeight: "600",
                padding: "8px 16px", borderRadius: "10px",
                border: isDark ? "1px solid rgba(212,175,55,0.2)" : "1px solid #d1d5db",
                cursor: "pointer",
              }}
            >
              {showAll ? "Daha Az Goster" : `Tum Yorumlari Gor (${reviews.length})`}
            </button>
          </div>
        )}
      </Container>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (min-width: 640px) {
          .reviews-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (min-width: 1024px) {
          .reviews-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
      `}} />
    </section>
  );
}
