"use client";

import Link from "next/link";
import { useAuth } from "@/components/AuthContext";
import { useTheme } from "@/components/ThemeContext";

export default function HesabimPage() {
  const { user, orders } = useAuth();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const stats = [
    { label: "Toplam Siparis", value: orders.length.toString(), icon: "&#128722;", color: isDark ? "#d4af37" : "#f27a1a" },
    { label: "Hazirlaniyor", value: orders.filter(o => o.status === "hazirlaniyor").length.toString(), icon: "&#128230;", color: "#3b82f6" },
    { label: "Kargoda", value: orders.filter(o => o.status === "kargoda").length.toString(), icon: "&#128666;", color: "#8b5cf6" },
    { label: "Teslim Edildi", value: orders.filter(o => o.status === "teslim-edildi").length.toString(), icon: "&#10004;", color: "#10b981" },
  ];

  const cardStyle = {
    background: isDark ? "#12122a" : "white",
    borderRadius: "14px",
    border: isDark ? "1px solid rgba(212,175,55,0.12)" : "1px solid #e5e7eb",
    padding: "20px",
    boxShadow: isDark ? "0 4px 20px rgba(0,0,0,0.3)" : "0 4px 12px rgba(0,0,0,0.03)",
  };

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: "700", color: isDark ? "#f5f5f7" : "#1f2937", marginBottom: "8px", fontFamily: "var(--font-display)" }}>
        Hos Geldiniz, <span style={{ color: isDark ? "#d4af37" : "#f27a1a" }}>{user?.name}</span>
      </h1>
      <p style={{ fontSize: "13px", color: isDark ? "#6b6b85" : "#6b7280", marginBottom: "24px" }}>
        Hesabinizi buradan yonetebilirsiniz.
      </p>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px", marginBottom: "24px" }} className="stats-grid">
        {stats.map((stat) => (
          <div key={stat.label} style={{ ...cardStyle, textAlign: "center" }}>
            <div style={{ fontSize: "24px", marginBottom: "4px" }} dangerouslySetInnerHTML={{ __html: stat.icon }} />
            <div style={{ fontSize: "28px", fontWeight: "800", color: stat.color, lineHeight: "1" }}>{stat.value}</div>
            <div style={{ fontSize: "11px", color: isDark ? "#6b6b85" : "#6b7280", marginTop: "4px" }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div style={cardStyle}>
        <h3 style={{ fontSize: "14px", fontWeight: "700", color: isDark ? "#f5f5f7" : "#1f2937", marginBottom: "12px" }}>Hizli Islemler</h3>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <Link href="/hesabim/siparislerim" style={{
            display: "flex", alignItems: "center", gap: "6px",
            padding: "10px 16px", borderRadius: "8px",
            background: isDark ? "rgba(212,175,55,0.1)" : "rgba(242,122,26,0.06)",
            color: isDark ? "#d4af37" : "#f27a1a",
            fontSize: "12px", fontWeight: "600", textDecoration: "none",
            border: isDark ? "1px solid rgba(212,175,55,0.2)" : "1px solid rgba(242,122,26,0.15)",
          }}>
            Siparislerimi Gor
          </Link>
          <Link href="/hesabim/profil" style={{
            display: "flex", alignItems: "center", gap: "6px",
            padding: "10px 16px", borderRadius: "8px",
            background: isDark ? "rgba(255,255,255,0.03)" : "#f9fafb",
            color: isDark ? "#a0a0b8" : "#4b5563",
            fontSize: "12px", fontWeight: "600", textDecoration: "none",
            border: isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid #e5e7eb",
          }}>
            Profilimi Duzenle
          </Link>
          <Link href="/#urunler" style={{
            display: "flex", alignItems: "center", gap: "6px",
            padding: "10px 16px", borderRadius: "8px",
            background: isDark ? "rgba(255,255,255,0.03)" : "#f9fafb",
            color: isDark ? "#a0a0b8" : "#4b5563",
            fontSize: "12px", fontWeight: "600", textDecoration: "none",
            border: isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid #e5e7eb",
          }}>
            Alisverise Devam Et
          </Link>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (min-width: 768px) { .stats-grid { grid-template-columns: repeat(4, 1fr) !important; } }
      `}} />
    </div>
  );
}
