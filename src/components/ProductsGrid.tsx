"use client";

import { motion } from "framer-motion";
import Container from "@/components/Container";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data/products";
import { useTheme } from "@/components/ThemeContext";

export default function ProductsGrid() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section id="urunler" style={{ padding: "2rem 0 3rem", background: isDark ? "#0a0a1a" : "#fff" }}>
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: "1.5rem" }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
            <div>
              <h2 style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.25rem, 3vw, 1.75rem)",
                fontWeight: "700",
                color: isDark ? "#f5f5f7" : "#1f2937",
                marginBottom: "4px",
              }}>
                Tum Urunler <span style={{ color: isDark ? "#d4af37" : "#c9a84c" }}>({products.length})</span>
              </h2>
              <p style={{ fontSize: "13px", color: isDark ? "#6b6b85" : "#6b7280" }}>
                Her urun kisiye ozel uretilir &bull; Ayni gun kargo
              </p>
            </div>
            <div style={{
              display: "flex", alignItems: "center", gap: "6px",
              background: isDark ? "rgba(212,175,55,0.1)" : "#fef3c7",
              padding: "6px 12px", borderRadius: "8px",
              border: isDark ? "1px solid rgba(212,175,55,0.2)" : "1px solid #fde68a",
            }}>
              <span style={{ fontSize: "14px" }}>&#10022;</span>
              <span style={{ fontSize: "11px", fontWeight: "600", color: isDark ? "#d4af37" : "#92400e" }}>
                Kisiye Ozel Uretim
              </span>
            </div>
          </div>
        </motion.div>

        <div
          style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}
          className="products-grid"
        >
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </Container>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (min-width: 640px) {
          .products-grid { grid-template-columns: repeat(3, 1fr) !important; gap: 12px !important; }
        }
        @media (min-width: 1024px) {
          .products-grid { grid-template-columns: repeat(4, 1fr) !important; gap: 14px !important; }
        }
        @media (min-width: 1280px) {
          .products-grid { grid-template-columns: repeat(5, 1fr) !important; gap: 16px !important; }
        }
      `}} />
    </section>
  );
}
