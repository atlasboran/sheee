"use client";

import Container from "@/components/Container";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useTheme } from "@/components/ThemeContext";
import Link from "next/link";

export default function GizlilikPolitikasiPage() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const sectionStyle = {
    marginBottom: "24px",
  };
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
            Gizlilik <span style={{ color: isDark ? "#d4af37" : "#f27a1a" }}>Politikasi</span>
          </h1>
          <p style={{ fontSize: "12px", color: isDark ? "#6b6b85" : "#9ca3af", marginBottom: "32px" }}>Son guncelleme: 23 Nisan 2026</p>

          <div style={{
            background: isDark ? "#12122a" : "white",
            borderRadius: "16px",
            border: isDark ? "1px solid rgba(212,175,55,0.1)" : "1px solid #e5e7eb",
            padding: "32px",
          }}>
            <div style={sectionStyle}>
              <h2 style={h2Style}>1. Genel Bilgi</h2>
              <p style={pStyle}>SheLife olarak musterilerimizin gizliligine onem veriyoruz. Bu gizlilik politikasi, web sitemizi kullanirken toplanan kisisel verilerin nasil islendigi, saklandigi ve korundugu hakkinda sizi bilgilendirmektedir.</p>
            </div>

            <div style={sectionStyle}>
              <h2 style={h2Style}>2. Toplanan Veriler</h2>
              <p style={pStyle}>Siparis surecinde asagidaki bilgiler toplanmaktadir:</p>
              <ul style={{ ...pStyle, paddingLeft: "20px", marginTop: "8px" }}>
                <li>Ad, soyad</li>
                <li>E-posta adresi</li>
                <li>Telefon numarasi</li>
                <li>Teslimat adresi</li>
                <li>Siparis ve urun tercihleri</li>
              </ul>
            </div>

            <div style={sectionStyle}>
              <h2 style={h2Style}>3. Verilerin Kullanim Amaci</h2>
              <p style={pStyle}>Toplanan kisisel veriler yalnizca siparis islemleri, teslimat, musteri hizmetleri ve yasal yukumlulukler kapsaminda kullanilmaktadir. Verileriniz ucuncu sahislarla paylasılmaz.</p>
            </div>

            <div style={sectionStyle}>
              <h2 style={h2Style}>4. Veri Guvenligi</h2>
              <p style={pStyle}>Kisisel verileriniz SSL sertifikasi ile sifrelenerek korunmaktadir. Yetkisiz erisim, degistirme veya ifsa edilmesini onlemek icin gerekli teknik ve idari onlemler alinmaktadir.</p>
            </div>

            <div style={sectionStyle}>
              <h2 style={h2Style}>5. Cerezler (Cookies)</h2>
              <p style={pStyle}>Web sitemiz, kullanici deneyimini iyilestirmek icin cerezler kullanmaktadir. Cerezler, tema tercihi ve oturum bilgileri gibi verileri saklar. Tarayici ayarlarinizdan cerezleri yonetebilirsiniz.</p>
            </div>

            <div style={{ ...sectionStyle, marginBottom: 0 }}>
              <h2 style={h2Style}>6. Iletisim</h2>
              <p style={pStyle}>Gizlilik politikamizla ilgili sorulariniz icin bizimle iletisime gecebilirsiniz:<br />E-posta: akyakapro@gmail.com<br />Telefon: 0544 566 42 69</p>
            </div>
          </div>
        </div>
      </Container>
    </main>
    <Footer />
    </>
  );
}
