"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { faqs } from "@/lib/data/products";
import Container from "@/components/Container";
import { useTheme } from "@/components/ThemeContext";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section id="sss" style={{ padding: "2rem 0 2.5rem", background: isDark ? "#0a0a1a" : "linear-gradient(to bottom, #f9fafb, white)" }}>
      <Container>
        <style dangerouslySetInnerHTML={{ __html: `
          .faq-container { max-width: 680px; margin: 0 auto; }
          @media (max-width: 640px) { .faq-container { max-width: 100%; } }
        `}} />

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          style={{ textAlign: "center", marginBottom: "1.5rem" }}
        >
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "6px",
            background: isDark ? "rgba(212,175,55,0.08)" : "rgba(242,122,26,0.08)",
            border: isDark ? "1px solid rgba(212,175,55,0.2)" : "1px solid rgba(242,122,26,0.2)",
            color: isDark ? "#d4af37" : "#e55d0a",
            fontSize: "10px", fontWeight: "600",
            padding: "4px 12px", borderRadius: "20px", marginBottom: "8px",
          }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            Sik Sorulan Sorular
          </div>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.2rem, 3vw, 1.6rem)",
            fontWeight: "700",
            color: isDark ? "#f5f5f7" : "#1f2937",
          }}>
            Merak <span style={{ color: isDark ? "#d4af37" : "#f27a1a" }}>Edilenler</span>
          </h2>
        </motion.div>

        <div className="faq-container">
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: i * 0.04 }}
                style={{ borderBottom: isDark ? "1px solid rgba(212,175,55,0.1)" : "1px solid rgba(242,122,26,0.2)" }}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  style={{
                    width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px",
                    padding: "16px 4px", border: "none",
                    background: "transparent",
                    cursor: "pointer", textAlign: "left", transition: "all 0.3s",
                  }}
                >
                  <h3 style={{
                    fontSize: "14px",
                    fontWeight: openIndex === i ? "700" : "500",
                    color: openIndex === i ? (isDark ? "#d4af37" : "#f27a1a") : (isDark ? "#e0e0f0" : "#1f2937"),
                    lineHeight: "1.4",
                    transition: "color 0.3s"
                  }}>
                    {faq.question}
                  </h3>
                  <div style={{
                    flexShrink: 0,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: openIndex === i ? (isDark ? "#d4af37" : "#f27a1a") : (isDark ? "#6b6b85" : "#9ca3af"),
                    transition: "all 0.3s",
                  }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="1.5"
                      style={{ transform: openIndex === i ? "rotate(135deg)" : "rotate(0deg)", transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)" }}>
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </div>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      style={{ overflow: "hidden" }}
                    >
                      <p style={{
                        fontSize: "13px",
                        color: isDark ? "#a0a0b8" : "#4b5563",
                        lineHeight: "1.7",
                        paddingBottom: "16px",
                        paddingRight: "24px",
                        paddingLeft: "4px"
                      }}>
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          {/* WhatsApp CTA */}
          <div style={{
            marginTop: "16px", textAlign: "center",
            background: isDark ? "rgba(212,175,55,0.05)" : "rgba(242,122,26,0.05)",
            borderRadius: "12px",
            padding: "16px",
            border: isDark ? "1px solid rgba(212,175,55,0.1)" : "1px solid rgba(242,122,26,0.15)",
          }}>
            <p style={{ fontSize: "13px", fontWeight: "600", color: isDark ? "#f5f5f7" : "#1f2937", marginBottom: "4px" }}>Baska sorunuz mu var?</p>
            <p style={{ fontSize: "11px", color: isDark ? "#6b6b85" : "#6b7280", marginBottom: "10px" }}>WhatsApp uzerinden bize ulasabilirsiniz.</p>
            <a href="https://wa.me/905445664269?text=Merhaba%2C%20bir%20sorum%20var."
              target="_blank" rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: "6px",
                background: "#25D366", color: "white", fontWeight: "600",
                fontSize: "12px", padding: "8px 20px", borderRadius: "8px",
                textDecoration: "none", transition: "all 0.2s",
              }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
              WhatsApp ile Sorun
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
