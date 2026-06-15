"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useAuth } from "@/components/AuthContext";
import { useTheme } from "@/components/ThemeContext";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { register } = useAuth();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name || !email || !password) { setError("Lutfen tum alanlari doldurun."); return; }
    if (password.length < 6) { setError("Sifre en az 6 karakter olmali."); return; }
    const success = register(email, password, name);
    if (success) {
      router.push("/hesabim");
    } else {
      setError("Bu e-posta adresi zaten kayitli.");
    }
  };

  const inputStyle = {
    width: "100%", padding: "12px 14px",
    border: isDark ? "1px solid rgba(212,175,55,0.2)" : "1px solid #d1d5db",
    borderRadius: "8px", fontSize: "14px", outline: "none",
    background: isDark ? "rgba(255,255,255,0.03)" : "white",
    color: isDark ? "#f5f5f7" : "#1f2937",
  };

  return (
    <>
      <Header />
      <main style={{
        minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center",
        background: isDark ? "#0a0a1a" : "#f9fafb", padding: "10rem 1rem 4rem",
      }}>
        <div style={{
          width: "100%", maxWidth: "460px",
          background: isDark ? "#12122a" : "white",
          borderRadius: "16px",
          border: isDark ? "1px solid rgba(212,175,55,0.15)" : "1px solid #e5e7eb",
          padding: "32px",
          boxShadow: isDark ? "0 10px 40px rgba(0,0,0,0.4)" : "0 10px 25px rgba(0,0,0,0.03)"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
            <Link href="/giris-yap" style={{ color: isDark ? "#d4af37" : "#374151" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
            </Link>
            <h1 style={{ fontSize: "1.25rem", fontWeight: "700", color: isDark ? "#f5f5f7" : "#1f2937", margin: 0, fontFamily: "var(--font-display)" }}>
              Hesap Olusturun
            </h1>
          </div>

          {error && (
            <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", color: "#ef4444", fontSize: "13px", padding: "10px 14px", borderRadius: "8px", marginBottom: "16px" }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: "700", color: isDark ? "#a0a0b8" : "#374151", marginBottom: "8px" }}>Ad Soyad</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Adiniz Soyadiniz" style={inputStyle} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: "700", color: isDark ? "#a0a0b8" : "#374151", marginBottom: "8px" }}>E-Posta</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ornek@email.com" style={inputStyle} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: "700", color: isDark ? "#a0a0b8" : "#374151", marginBottom: "8px" }}>Sifre</label>
              <div style={{ position: "relative" }}>
                <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="En az 6 karakter" style={inputStyle} />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: isDark ? "#6b6b85" : "#9ca3af" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                </button>
              </div>
            </div>

            <button type="submit" style={{
              width: "100%", padding: "14px",
              background: isDark ? "linear-gradient(135deg, #d4af37, #b8941f)" : "#f27a1a",
              color: isDark ? "#0a0a1a" : "white", border: "none",
              borderRadius: "8px", fontSize: "15px", fontWeight: "700", cursor: "pointer", marginTop: "8px",
              boxShadow: isDark ? "0 4px 12px rgba(212,175,55,0.3)" : "0 4px 12px rgba(242,122,26,0.2)"
            }}>
              Uye Ol
            </button>
          </form>

          <div style={{ marginTop: "24px", textAlign: "center", fontSize: "13px" }}>
            <span style={{ color: isDark ? "#6b6b85" : "#6b7280" }}>Zaten hesabiniz var mi? </span>
            <Link href="/giris-yap" style={{ color: isDark ? "#d4af37" : "#f27a1a", fontWeight: "700", textDecoration: "none" }}>Giris Yap</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
