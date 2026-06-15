"use client";

import Container from "@/components/Container";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useTheme } from "@/components/ThemeContext";
import Link from "next/link";

export default function IptalIadePage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const sectionStyle = { marginBottom: "24px" };
  const h2Style = {
    fontSize: "18px", fontWeight: "700" as const,
    color: isDark ? "#f5f5f7" : "#1f2937",
    marginBottom: "12px",
  };
  const pStyle = {
    fontSize: "14px", lineHeight: "1.8",
    color: isDark ? "#a0a0b8" : "#4b5563",
  };

  return (
    <>
    <Header />
    <main style={{
      paddingTop: "200px", paddingBottom: "60px",
      background: isDark ? "#0a0a1a" : "#f9fafb",
      minHeight: "100vh",
    }}>
      <Container>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <Link href="/" style={{
            fontSize: "13px", color: isDark ? "#d4af37" : "#f27a1a", textDecoration: "none",
            marginBottom: "20px", display: "inline-flex", alignItems: "center", gap: "8px",
            padding: "8px 16px", borderRadius: "10px",
            background: isDark ? "rgba(212,175,55,0.06)" : "rgba(242,122,26,0.06)",
            border: isDark ? "1px solid rgba(212,175,55,0.12)" : "1px solid rgba(242,122,26,0.12)",
            fontWeight: "600", transition: "all 0.2s",
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
            Ana Sayfaya Dön
          </Link>
          <h1 style={{
            fontSize: "clamp(1.5rem, 4vw, 2rem)", fontWeight: "800",
            color: isDark ? "#f5f5f7" : "#1f2937",
            marginBottom: "8px", marginTop: "16px",
          }}>
            Iptal & <span style={{ color: isDark ? "#d4af37" : "#f27a1a" }}>Iade Politikasi</span>
          </h1>
          <p style={{ fontSize: "12px", color: isDark ? "#6b6b85" : "#9ca3af", marginBottom: "32px" }}>Son guncelleme: 23 Nisan 2026</p>

          <div style={{
            background: isDark ? "#12122a" : "white",
            borderRadius: "16px",
            border: isDark ? "1px solid rgba(212,175,55,0.1)" : "1px solid #e5e7eb",
            padding: "32px",
          }}>
            <div style={{
              background: isDark ? "rgba(212,175,55,0.06)" : "rgba(242,122,26,0.06)",
              border: isDark ? "1px solid rgba(212,175,55,0.15)" : "1px solid rgba(242,122,26,0.15)",
              borderRadius: "12px", padding: "16px", marginBottom: "24px",
            }}>
              <p style={{ fontSize: "13px", fontWeight: "600", color: isDark ? "#d4af37" : "#f27a1a", marginBottom: "4px" }}>Onemli Bilgi</p>
              <p style={{ fontSize: "13px", color: isDark ? "#a0a0b8" : "#4b5563", lineHeight: "1.6" }}>
                Urunlerimiz kisiye ozel uretildigi icin, uretim surecine baslandiktan sonra iptal ve iade kabul edilememektedir. Lutfen siparisinizi vermeden once bilgileri dikkatlice kontrol ediniz.
              </p>
            </div>

            <div style={sectionStyle}>
              <h2 style={h2Style}>1. Siparis Iptali</h2>
              <p style={pStyle}>Siparisinizi, uretim surecine baslanmadan once iptal edebilirsiniz. Iptal taleplerinizi WhatsApp veya e-posta uzerinden iletebilirsiniz. Uretim basladiktan sonra iptal talepleri kabul edilememektedir.</p>
            </div>

            <div style={sectionStyle}>
              <h2 style={h2Style}>2. Iade Kosullari</h2>
              <p style={pStyle}>Asagidaki durumlarda iade kabul edilmektedir:</p>
              <ul style={{ ...pStyle, paddingLeft: "20px", marginTop: "8px" }}>
                <li>Urun hasarli veya kusurlu gelirse</li>
                <li>Yanlis urun gonderilmisse</li>
                <li>Isimlik yazisi siparis ile uyusmuyorsa</li>
              </ul>
            </div>

            <div style={sectionStyle}>
              <h2 style={h2Style}>3. Iade Sureci</h2>
              <p style={pStyle}>Urunu teslim aldiginiz tarihten itibaren 14 gun icerisinde iade talebinde bulunabilirsiniz. Iade icin oncelikle bizimle iletisime gecmeniz gerekmektedir. Iade onaylanan urunler, orijinal ambalajinda ve kullanilmamis sekilde gonderilmelidir.</p>
            </div>

            <div style={sectionStyle}>
              <h2 style={h2Style}>4. Iade Kargo Ucreti</h2>
              <p style={pStyle}>Urun hatamizdan kaynakli iade durumlarinda kargo ucreti tarafimizca karsilanir. Diger durumlarda iade kargo ucreti aliciya aittir.</p>
            </div>

            <div style={{ ...sectionStyle, marginBottom: 0 }}>
              <h2 style={h2Style}>5. Iletisim</h2>
              <p style={pStyle}>Iptal ve iade talepleriniz icin:<br />WhatsApp: 0541 636 25 71<br />E-posta: akyakapro@gmail.com</p>
            </div>
          </div>
        </div>
      </Container>
    </main>
    <Footer />
    </>
  );
}
