"use client";

import Container from "@/components/Container";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useTheme } from "@/components/ThemeContext";
import Link from "next/link";

export default function KVKKPage() {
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
            KVKK <span style={{ color: isDark ? "#d4af37" : "#f27a1a" }}>Aydinlatma Metni</span>
          </h1>
          <p style={{ fontSize: "12px", color: isDark ? "#6b6b85" : "#9ca3af", marginBottom: "32px" }}>6698 Sayili Kisisel Verilerin Korunmasi Kanunu</p>

          <div style={{
            background: isDark ? "#12122a" : "white",
            borderRadius: "16px",
            border: isDark ? "1px solid rgba(212,175,55,0.1)" : "1px solid #e5e7eb",
            padding: "32px",
          }}>
            <div style={sectionStyle}>
              <h2 style={h2Style}>1. Veri Sorumlusu</h2>
              <p style={pStyle}>6698 sayili Kisisel Verilerin Korunmasi Kanunu (&quot;KVKK&quot;) uyarinca, kisisel verileriniz veri sorumlusu olarak SheLife tarafindan asagida aciklanan amaclarla islenmektedir.</p>
            </div>

            <div style={sectionStyle}>
              <h2 style={h2Style}>2. Kisisel Verilerin Islenmesi</h2>
              <p style={pStyle}>Kisisel verileriniz; siparis islemlerinin gerceklestirilmesi, urunlerin teslimat adresinize gonderilmesi, musteri memnuniyetinin saglanmasi, yasal yukumluluklerin yerine getirilmesi amaclariyla islenmektedir.</p>
            </div>

            <div style={sectionStyle}>
              <h2 style={h2Style}>3. Kisisel Verilerin Aktarilmasi</h2>
              <p style={pStyle}>Toplanan kisisel verileriniz; kargo sirketleri, odeme kuruluslari ve yasal merciler disinda ucuncu kisilerle paylasilmamaktadir.</p>
            </div>

            <div style={sectionStyle}>
              <h2 style={h2Style}>4. Veri Saklama Suresi</h2>
              <p style={pStyle}>Kisisel verileriniz, ilgili mevzuatta belirtilen sureler boyunca saklanmakta olup, bu surelerin sonunda guvenlii bir sekilde silinmekte veya anonim hale getirilmektedir.</p>
            </div>

            <div style={sectionStyle}>
              <h2 style={h2Style}>5. Ilgili Kisinin Haklari</h2>
              <p style={pStyle}>KVKK&apos;nin 11. maddesi uyarinca asagidaki haklara sahipsiniz:</p>
              <ul style={{ ...pStyle, paddingLeft: "20px", marginTop: "8px" }}>
                <li>Kisisel verilerinizin islenip islenmedigini ogrenme</li>
                <li>Islenmisse buna iliskin bilgi talep etme</li>
                <li>Isleme amacini ve bunlarin amacina uygun kullanilip kullanilmadigini ogrenme</li>
                <li>Eksik veya yanlis islenmisse duzeltilmesini isteme</li>
                <li>KVKK&apos;da ongokulen kosullar cercevesinde silinmesini isteme</li>
                <li>Islenen verilerin munhasiran otomatik sistemler vasitasiyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya cikmasina itiraz etme</li>
              </ul>
            </div>

            <div style={{ ...sectionStyle, marginBottom: 0 }}>
              <h2 style={h2Style}>6. Iletisim</h2>
              <p style={pStyle}>KVKK kapsamindaki haklarinizi kullanmak icin:<br />E-posta: akyakapro@gmail.com<br />Telefon: 0544 566 42 69</p>
            </div>
          </div>
        </div>
      </Container>
    </main>
    <Footer />
    </>
  );
}
