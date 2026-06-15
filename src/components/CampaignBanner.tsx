"use client";

import { useState, useEffect } from "react";
import Container from "@/components/Container";
import { useTheme } from "@/components/ThemeContext";

export default function CampaignBanner() {
  const [timeLeft, setTimeLeft] = useState({ hours: 5, minutes: 47, seconds: 33 });
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; minutes = 59; seconds = 59; }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <section className="campaign-banner" style={{
      background: isDark
        ? "linear-gradient(90deg, #1a1a3e, #0f0f23, #1a1a3e)"
        : "linear-gradient(90deg, #ff4d00, #ff6a00, #f27a1a, #ff6a00, #ff4d00)",
      backgroundSize: "200% 100%",
      animation: "bannerShimmer 3s ease infinite",
      padding: "0",
      overflow: "hidden",
      position: "relative",
      borderTop: isDark ? "1px solid rgba(212,175,55,0.15)" : "none",
      borderBottom: isDark ? "1px solid rgba(212,175,55,0.15)" : "none",
    }}>
      {/* Flash particles */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        {[...Array(8)].map((_, i) => (
          <div key={i} style={{
            position: "absolute",
            width: "4px", height: "4px",
            background: isDark ? "#d4af37" : "white",
            borderRadius: "50%",
            opacity: 0.6,
            left: `${10 + i * 12}%`,
            top: `${20 + (i % 3) * 25}%`,
            animation: `flashDot ${1.5 + i * 0.2}s ease-in-out infinite alternate`,
          }} />
        ))}
      </div>

      <Container>
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "center",
          gap: "12px", padding: "12px 0", flexWrap: "wrap",
        }}>
          {/* Flash icon */}
          <div style={{
            display: "flex", alignItems: "center", gap: "6px",
            background: isDark ? "rgba(212,175,55,0.15)" : "rgba(0,0,0,0.2)",
            borderRadius: "6px", padding: "6px 12px", flexShrink: 0,
            border: isDark ? "1px solid rgba(212,175,55,0.2)" : "none",
          }}>
            <span style={{ fontSize: "18px", animation: "flashPulse 0.8s ease-in-out infinite" }}>&#9889;</span>
            <span style={{
              color: isDark ? "#d4af37" : "white",
              fontSize: "11px", fontWeight: "800", letterSpacing: "0.1em", textTransform: "uppercase",
            }}>FLASH</span>
          </div>

          {/* Main text */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", justifyContent: "center" }}>
            <span style={{
              color: isDark ? "#e0e0f0" : "white",
              fontSize: "14px", fontWeight: "700",
              textShadow: isDark ? "none" : "0 1px 3px rgba(0,0,0,0.3)",
            }}>
              Tum pazaryerlerinden
            </span>
            <span style={{
              background: isDark ? "#d4af37" : "white",
              color: isDark ? "#0a0a1a" : "#ff4d00",
              fontWeight: "900", fontSize: "18px",
              padding: "2px 10px", borderRadius: "6px",
              animation: "pricePop 2s ease-in-out infinite",
            }}>
              %32 ALTINA
            </span>
            <span style={{
              color: isDark ? "#d4af37" : "#fff3cd",
              fontSize: "14px", fontWeight: "700",
              textShadow: isDark ? "none" : "0 1px 3px rgba(0,0,0,0.3)",
            }}>
              fiyat garantisi!
            </span>
          </div>

          {/* Separator */}
          <div style={{ width: "1px", height: "28px", background: isDark ? "rgba(212,175,55,0.3)" : "rgba(255,255,255,0.3)", flexShrink: 0 }} className="campaign-sep" />

          {/* Timer */}
          <div style={{ display: "flex", alignItems: "center", gap: "4px", flexShrink: 0 }}>
            <span style={{ color: isDark ? "#a0a0b8" : "rgba(255,255,255,0.8)", fontSize: "11px", fontWeight: "600", marginRight: "4px" }}>
              Sinirli Sure:
            </span>
            {[pad(timeLeft.hours), pad(timeLeft.minutes), pad(timeLeft.seconds)].map((val, i) => (
              <span key={i} style={{ display: "flex", alignItems: "center", gap: "2px" }}>
                <span style={{
                  background: isDark ? "rgba(212,175,55,0.15)" : "rgba(0,0,0,0.3)",
                  color: isDark ? "#d4af37" : "white",
                  fontWeight: "900", fontSize: "14px",
                  padding: "3px 6px", borderRadius: "4px",
                  fontVariantNumeric: "tabular-nums",
                  minWidth: "28px", textAlign: "center",
                  border: isDark ? "1px solid rgba(212,175,55,0.2)" : "none",
                }}>
                  {val}
                </span>
                {i < 2 && <span style={{ color: isDark ? "#d4af37" : "white", fontWeight: "700", fontSize: "14px" }}>:</span>}
              </span>
            ))}
          </div>

          {/* CTA */}
          <a href="#siparis" style={{
            background: isDark ? "linear-gradient(135deg, #d4af37, #b8941f)" : "white",
            color: isDark ? "#0a0a1a" : "#ff4d00",
            fontWeight: "800", fontSize: "12px",
            padding: "8px 16px", borderRadius: "8px",
            textDecoration: "none", flexShrink: 0,
            boxShadow: isDark ? "0 2px 12px rgba(212,175,55,0.3)" : "0 2px 8px rgba(0,0,0,0.2)",
            transition: "transform 0.2s",
            display: "flex", alignItems: "center", gap: "4px",
          }} className="campaign-cta">
            &#128722; Hemen Al
          </a>
        </div>
      </Container>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes bannerShimmer {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes flashPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.3); }
        }
        @keyframes pricePop {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }
        @keyframes flashDot {
          0% { opacity: 0.2; transform: scale(0.5); }
          100% { opacity: 0.8; transform: scale(1.5); }
        }
        .campaign-cta:hover { transform: scale(1.05) !important; }
        @media (max-width: 640px) {
          .campaign-sep { display: none !important; }
          .campaign-cta { width: 100%; justify-content: center; }
        }
      `}} />
    </section>
  );
}
