"use client";

import { useAuth } from "@/components/AuthContext";
import { useTheme } from "@/components/ThemeContext";

const statusLabels = {
  "hazirlaniyor": { label: "Hazirlaniyor", color: "#3b82f6", bg: "rgba(59,130,246,0.1)" },
  "kargoda": { label: "Kargoda", color: "#8b5cf6", bg: "rgba(139,92,246,0.1)" },
  "teslim-edildi": { label: "Teslim Edildi", color: "#10b981", bg: "rgba(16,185,129,0.1)" },
};

export default function SiparislerimPage() {
  const { orders } = useAuth();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const cardStyle = {
    background: isDark ? "#12122a" : "white",
    borderRadius: "14px",
    border: isDark ? "1px solid rgba(212,175,55,0.12)" : "1px solid #e5e7eb",
    padding: "16px",
    boxShadow: isDark ? "0 4px 20px rgba(0,0,0,0.3)" : "0 4px 12px rgba(0,0,0,0.03)",
  };

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: "700", color: isDark ? "#f5f5f7" : "#1f2937", marginBottom: "20px", fontFamily: "var(--font-display)" }}>
        Siparislerim
      </h1>

      {orders.length === 0 ? (
        <div style={{ ...cardStyle, textAlign: "center", padding: "40px 20px" }}>
          <div style={{ fontSize: "40px", marginBottom: "12px" }}>&#128722;</div>
          <p style={{ fontSize: "14px", fontWeight: "600", color: isDark ? "#f5f5f7" : "#1f2937", marginBottom: "4px" }}>Henuz siparisiniz yok</p>
          <p style={{ fontSize: "12px", color: isDark ? "#6b6b85" : "#6b7280" }}>Alisverise baslayin ve siparislerinizi burada takip edin.</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {orders.map((order) => {
            const status = statusLabels[order.status];
            return (
              <div key={order.id} style={cardStyle}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                  <div style={{ fontSize: "11px", color: isDark ? "#6b6b85" : "#6b7280" }}>
                    Siparis #{order.id.slice(-6)} &bull; {new Date(order.date).toLocaleDateString("tr-TR")}
                  </div>
                  <span style={{
                    fontSize: "10px", fontWeight: "700",
                    padding: "3px 10px", borderRadius: "12px",
                    color: status.color, background: status.bg,
                  }}>
                    {status.label}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{
                    width: "60px", height: "60px", borderRadius: "10px",
                    background: isDark ? "#0f0f23" : "#f9fafb",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "24px", flexShrink: 0,
                    border: isDark ? "1px solid rgba(212,175,55,0.1)" : "1px solid #e5e7eb",
                  }}>&#128230;</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: "13px", fontWeight: "600", color: isDark ? "#f5f5f7" : "#1f2937", marginBottom: "2px" }}>{order.productName}</div>
                    <div style={{ fontSize: "11px", color: isDark ? "#6b6b85" : "#6b7280" }}>
                      Isimlik: {order.doorText} {order.doorNumber ? `| No: ${order.doorNumber}` : ""}
                    </div>
                    <div style={{ fontSize: "11px", color: isDark ? "#6b6b85" : "#6b7280" }}>{order.city}</div>
                  </div>
                  <div style={{ fontSize: "16px", fontWeight: "800", color: isDark ? "#d4af37" : "#f27a1a", flexShrink: 0 }}>
                    {order.price} TL
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
