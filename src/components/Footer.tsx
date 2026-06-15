"use client";

import Link from "next/link";
import Image from "next/image";
import Container from "./Container";
import { siteInfo } from "@/lib/data/products";
import { useTheme } from "@/components/ThemeContext";

export default function Footer() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <footer className="site-footer" style={{
      background: isDark ? "#060612" : "#0f1115",
      color: isDark ? "#a0a0b8" : "#d1d5db",
      paddingTop: "3rem",
      paddingBottom: "100px",
      borderTop: isDark ? "1px solid rgba(212,175,55,0.1)" : "1px solid #1f2937",
    }}>
      <Container>
        <div className="footer-grid" style={{
          display: "grid",
          gap: "2.5rem",
          marginBottom: "2.5rem"
        }}>
          {/* Brand & Contact */}
          <div>
            <div style={{ marginBottom: "1.5rem" }}>
              <Image src="/logo-white.png" alt="SheLife Logo" width={160} height={56} style={{ objectFit: "contain" }} />
            </div>
            <p style={{ fontSize: "13px", color: isDark ? "#6b6b85" : "#9ca3af", lineHeight: "1.7", marginBottom: "1.5rem" }}>
              Premium kalitede kisiye ozel ahsap kapi isimligi. Izmir, Seferihisar merkezli uretim ile Turkiye&apos;nin her yerine ucretsiz kargo.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <a href={`tel:${siteInfo.phone}`} style={{ display: "flex", alignItems: "center", gap: "10px", color: "#f3f4f6", textDecoration: "none", fontSize: "14px", fontWeight: "600" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#d4af37" : "#c9a84c"} strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                {siteInfo.phone}
              </a>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", color: isDark ? "#6b6b85" : "#9ca3af", fontSize: "13px" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#d4af37" : "#c9a84c"} strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                Izmir, Seferihisar
              </div>
              <a href={siteInfo.instagramUrl} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "10px", color: "#f3f4f6", textDecoration: "none", fontSize: "14px", fontWeight: "600" }}
                onMouseOver={e => e.currentTarget.style.color = isDark ? '#d4af37' : '#c9a84c'}
                onMouseOut={e => e.currentTarget.style.color = '#f3f4f6'}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#d4af37" : "#c9a84c"} strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                @{siteInfo.instagram}
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: "15px", fontWeight: "700", color: "white", marginBottom: "1.25rem", fontFamily: "var(--font-display)" }}>Hizli Linkler</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { label: "Tum Urunler", href: "/#urunler" },
                { label: "Hesabim", href: "/hesabim" },
                { label: "Musteri Yorumlari", href: "/#yorumlar" },
                { label: "Sik Sorulan Sorular", href: "/#sss" },
                { label: "Giris Yap", href: "/giris-yap" },
                { label: "Uye Ol", href: "/uye-ol" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} style={{ color: isDark ? "#6b6b85" : "#9ca3af", textDecoration: "none", fontSize: "13px", transition: "color 0.2s" }}
                    onMouseOver={e => e.currentTarget.style.color = isDark ? '#d4af37' : '#c9a84c'}
                    onMouseOut={e => e.currentTarget.style.color = isDark ? '#6b6b85' : '#9ca3af'}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Pazaryerleri */}
          <div>
            <h4 style={{ fontSize: "15px", fontWeight: "700", color: "white", marginBottom: "1.25rem", fontFamily: "var(--font-display)" }}>Pazaryerleri</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <a href="#" style={{ color: isDark ? "#6b6b85" : "#9ca3af", textDecoration: "none", fontSize: "13px", display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: isDark ? "#d4af37" : "#f27a1a" }} /> Trendyol <span style={{ opacity: 0.5 }}>(1200+)</span>
              </a>
              <a href="#" style={{ color: isDark ? "#6b6b85" : "#9ca3af", textDecoration: "none", fontSize: "13px", display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#ff6000" }} /> Hepsiburada <span style={{ opacity: 0.5 }}>(800+)</span>
              </a>
              <a href="#" style={{ color: isDark ? "#6b6b85" : "#9ca3af", textDecoration: "none", fontSize: "13px", display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: isDark ? "#a0a0b8" : "#000000" }} /> Amazon <span style={{ opacity: 0.5 }}>(350+)</span>
              </a>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 style={{ fontSize: "15px", fontWeight: "700", color: "white", marginBottom: "1.25rem", fontFamily: "var(--font-display)" }}>Yasal Bilgiler</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { label: "Gizlilik Politikasi", href: "/gizlilik-politikasi" },
                { label: "Kullanim Kosullari", href: "/kullanim-kosullari" },
                { label: "KVKK Aydinlatma Metni", href: "/kvkk" },
                { label: "Iptal ve Iade Kosullari", href: "/iptal-iade" },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} style={{ color: isDark ? "#6b6b85" : "#9ca3af", textDecoration: "none", fontSize: "13px", transition: "color 0.2s" }}
                    onMouseOver={e => e.currentTarget.style.color = isDark ? '#d4af37' : '#c9a84c'}
                    onMouseOut={e => e.currentTarget.style.color = isDark ? '#6b6b85' : '#9ca3af'}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Security & Payment Line */}
        <div className="footer-security-row" style={{
          borderTop: isDark ? "1px solid rgba(212,175,55,0.08)" : "1px solid #1f2937",
          padding: "1.5rem 0",
          display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "1rem"
        }}>
          {/* Güvenlik ikonları */}
          <div style={{
            background: isDark ? "rgba(212,175,55,0.05)" : "rgba(255,255,255,0.03)",
            border: isDark ? "1px solid rgba(212,175,55,0.1)" : "1px solid rgba(255,255,255,0.05)",
            padding: "8px 12px", borderRadius: "8px", display: "flex", alignItems: "center", gap: "6px"
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#d4af37" : "#10b981"} strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
            <span style={{ fontSize: "11px", color: "white", fontWeight: "700" }}>SSL</span>
          </div>
          <div style={{
            background: isDark ? "rgba(212,175,55,0.05)" : "rgba(255,255,255,0.03)",
            border: isDark ? "1px solid rgba(212,175,55,0.1)" : "1px solid rgba(255,255,255,0.05)",
            padding: "8px 12px", borderRadius: "8px", display: "flex", alignItems: "center", gap: "6px"
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
            <span style={{ fontSize: "11px", color: "white", fontWeight: "700" }}>ETBİS</span>
          </div>

          {/* Ödeme ikonları */}
          <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
            <div style={{ background: "white", padding: "5px 10px", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "#0055FF", fontWeight: "900", fontStyle: "italic", fontSize: "12px", letterSpacing: "-0.5px" }}>iyzico</span>
            </div>
            <div style={{ background: "rgba(255,255,255,0.08)", padding: "5px 10px", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="28" height="16" viewBox="0 0 48 16" fill="none"><path d="M17.5 1.2l-2.3 13.6h3.7l2.3-13.6h-3.7zm15.8 0l-3.5 9.3-1.4-7.6c-.2-.9-.9-1.7-1.8-1.7h-6.1l-.1.4c1.4.3 3 .8 3.9 1.4.6.3.7.6.9 1.4l2.8 10.4h3.8l5.8-13.6h-4.3zm-25.2 0L4.4 14.8h3.8l.6-3.3h4.4c3.2 0 5.4-1.7 5.9-4.3.2-1.1.1-2-.4-2.7-.6-.8-1.7-1.4-3.2-1.4l-7.4.1zm1.2 3.1h3.2c1 0 1.8.3 1.6 1.5-.2 1.2-1.1 1.8-2.2 1.8H8.7l1.6-3.3zm31.2-.1c-1.2 0-2.1.3-2.8.7l.5 2.7c.6-.3 1.4-.6 2.4-.6.7 0 1.2.2 1.2.7 0 .3-.1.5-.1.5h-.8c-3 0-4.9 1.3-5.1 3.3-.1 1.4 1 2.5 2.8 2.5 1.1 0 1.9-.4 2.4-1l-.1.8h3.3l1.2-6.7c.2-1.7-1.3-2.9-4.9-2.9zm.3 6.5c-.6 0-1-.3-.9-.8.1-.7.8-1.2 1.8-1.2h.5l-.2 1c-.2.6-.7 1-1.2 1z" fill="white"/></svg>
            </div>
            <div style={{ background: "rgba(255,255,255,0.08)", padding: "5px 10px", borderRadius: "6px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="26" height="16" viewBox="0 0 40 16" fill="none"><circle cx="14" cy="8" r="7" fill="#EB001B" opacity="0.8"/><circle cx="26" cy="8" r="7" fill="#F79E1B" opacity="0.8"/><path d="M20 2.5a6.97 6.97 0 0 0-2.5 5.5c0 2.2 1 4.2 2.5 5.5a6.97 6.97 0 0 0 2.5-5.5c0-2.2-1-4.2-2.5-5.5z" fill="#FF5F00"/></svg>
            </div>
            <div style={{ background: "rgba(255,255,255,0.08)", padding: "5px 10px", borderRadius: "6px" }}>
              <span style={{ fontSize: "10px", fontWeight: "800", color: "white", letterSpacing: "0.5px" }}>TROY</span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div style={{ borderTop: isDark ? "1px solid rgba(212,175,55,0.08)" : "1px solid #1f2937", padding: "1.5rem 0", textAlign: "center", fontSize: "11px", color: "#6b7280" }}>
          &copy; {new Date().getFullYear()} SheLife Kapi Susu. Tum haklari saklidir.
        </div>
      </Container>

      <style dangerouslySetInnerHTML={{ __html: `
        .footer-grid {
          grid-template-columns: 1fr;
        }
        @media (min-width: 640px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .site-footer {
            padding-bottom: 2rem !important;
          }
        }
        @media (min-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1.5fr 1fr 1fr 1fr;
          }
        }
        .footer-security-row {
          flex-direction: column;
          align-items: flex-start !important;
        }
        @media (min-width: 640px) {
          .footer-security-row {
            flex-direction: row;
            align-items: center !important;
          }
        }
      `}} />
    </footer>
  );
}
