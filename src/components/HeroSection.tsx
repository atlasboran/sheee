"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@/components/Container";
import { useTheme } from "@/components/ThemeContext";

const banners = [
  {
    id: 1,
    src: "/images/hero-banner3.png",
    alt: "SheLife - Kisiye Ozel Ahsap Kapi Isimligi"
  },
  {
    id: 2,
    src: "/images/hero-banner2.png",
    alt: "SheLife - Yeni Sezon Kapi Isimlikleri"
  }
];

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-section" style={{
      position: "relative", overflow: "hidden", width: "100%",
      background: isDark ? "#0a0a1a" : "#fff",
      paddingBottom: "1rem",
    }}>
      <Container>
        <div style={{
          position: "relative", width: "100%", margin: "0 auto",
          borderRadius: isDark ? "20px" : "24px",
          overflow: "hidden",
          boxShadow: isDark
            ? "0 10px 40px rgba(212, 175, 55, 0.08), 0 0 0 1px rgba(212, 175, 55, 0.1)"
            : "0 10px 30px rgba(0,0,0,0.08)",
        }}>
          <Image
            src={banners[0].src}
            alt=""
            width={1920}
            height={1080}
            style={{ width: "100%", height: "auto", visibility: "hidden", display: "block" }}
            priority
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              style={{ position: "absolute", inset: 0 }}
            >
              <Image
                src={banners[currentIndex].src}
                alt={banners[currentIndex].alt}
                fill
                style={{ objectFit: "cover" }}
                priority={currentIndex === 0}
              />
              {/* Dark mode gold overlay */}
              {isDark && (
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(180deg, rgba(10,10,26,0.1) 0%, rgba(10,10,26,0.3) 100%)",
                  pointerEvents: "none",
                }} />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Slider Indicators */}
          <div style={{
            position: "absolute", bottom: "16px", left: "0", right: "0",
            display: "flex", justifyContent: "center", gap: "8px", zIndex: 10
          }}>
            {banners.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                style={{
                  width: currentIndex === idx ? "24px" : "8px",
                  height: "8px",
                  borderRadius: "4px",
                  background: currentIndex === idx
                    ? (isDark ? "#d4af37" : "#c9a84c")
                    : "rgba(156,163,175,0.5)",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  padding: 0
                }}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </Container>

      <style dangerouslySetInnerHTML={{ __html: `
        .hero-section {
          padding-top: 175px;
        }
        @media (max-width: 767px) {
          .hero-section {
            padding-top: 150px;
          }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .hero-section {
            padding-top: 150px;
          }
        }
      `}} />
    </section>
  );
}
