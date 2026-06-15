"use client";

import { useState } from "react";
import { useAuth } from "@/components/AuthContext";
import { useTheme } from "@/components/ThemeContext";

export default function ProfilPage() {
  const { user, updateProfile } = useAuth();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [address, setAddress] = useState(user?.address || "");
  const [city, setCity] = useState(user?.city || "");
  const [saved, setSaved] = useState(false);

  const inputStyle = {
    width: "100%", padding: "12px 14px",
    border: isDark ? "1px solid rgba(212,175,55,0.2)" : "1px solid #d1d5db",
    borderRadius: "8px", fontSize: "14px", outline: "none",
    background: isDark ? "rgba(255,255,255,0.03)" : "white",
    color: isDark ? "#f5f5f7" : "#1f2937",
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, phone, address, city });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div>
      <h1 style={{ fontSize: "1.5rem", fontWeight: "700", color: isDark ? "#f5f5f7" : "#1f2937", marginBottom: "20px", fontFamily: "var(--font-display)" }}>
        Profil Bilgilerim
      </h1>

      <div style={{
        background: isDark ? "#12122a" : "white",
        borderRadius: "14px",
        border: isDark ? "1px solid rgba(212,175,55,0.12)" : "1px solid #e5e7eb",
        padding: "24px",
        boxShadow: isDark ? "0 4px 20px rgba(0,0,0,0.3)" : "0 4px 12px rgba(0,0,0,0.03)",
      }}>
        {saved && (
          <div style={{
            background: isDark ? "rgba(52,211,153,0.1)" : "#f0fdf4",
            border: isDark ? "1px solid rgba(52,211,153,0.2)" : "1px solid #bbf7d0",
            color: isDark ? "#34d399" : "#16a34a",
            fontSize: "13px", padding: "10px 14px", borderRadius: "8px", marginBottom: "16px",
          }}>
            Profil bilgileriniz basariyla guncellendi.
          </div>
        )}

        <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: "700", color: isDark ? "#a0a0b8" : "#374151", marginBottom: "6px" }}>Ad Soyad</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: "700", color: isDark ? "#a0a0b8" : "#374151", marginBottom: "6px" }}>E-Posta</label>
              <input type="email" value={user?.email || ""} disabled
                style={{ ...inputStyle, opacity: 0.6, cursor: "not-allowed" }} />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: "700", color: isDark ? "#a0a0b8" : "#374151", marginBottom: "6px" }}>Telefon</label>
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="05XX XXX XX XX" style={inputStyle} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: "700", color: isDark ? "#a0a0b8" : "#374151", marginBottom: "6px" }}>Sehir</label>
              <input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Istanbul" style={inputStyle} />
            </div>
          </div>

          <div>
            <label style={{ display: "block", fontSize: "12px", fontWeight: "700", color: isDark ? "#a0a0b8" : "#374151", marginBottom: "6px" }}>Adres</label>
            <textarea value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Mahalle, sokak, bina no, daire no..."
              rows={3}
              style={{ ...inputStyle, resize: "vertical" }} />
          </div>

          <button type="submit" style={{
            width: "fit-content", padding: "12px 32px",
            background: isDark ? "linear-gradient(135deg, #d4af37, #b8941f)" : "#f27a1a",
            color: isDark ? "#0a0a1a" : "white", border: "none",
            borderRadius: "8px", fontSize: "14px", fontWeight: "700", cursor: "pointer",
          }}>
            Kaydet
          </button>
        </form>
      </div>
    </div>
  );
}
