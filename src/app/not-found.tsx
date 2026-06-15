import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data/products";

export default function NotFound() {
  const popularProducts = products.slice(0, 4);

  return (
    <>
      <Header />
      <main className="not-found-main" style={{ minHeight: "60vh", padding: "4rem 0" }}>
        <Container>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div className="not-found-icon" style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              width: "80px", height: "80px", borderRadius: "50%",
              marginBottom: "1.5rem",
            }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>

            <h1 className="not-found-title" style={{
              fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
              fontWeight: "800", marginBottom: "1rem",
            }}>
              Bu kategori henuz <span className="not-found-accent">hazirlaniyor</span>
            </h1>

            <p className="not-found-desc" style={{ fontSize: "16px", maxWidth: "600px", margin: "0 auto", lineHeight: "1.6" }}>
              Tikladiginiz kategori veya sayfa su anda guncelleniyor ya da yeni urunler ekleniyor olabilir.
              Sizi anasayfaya veya en cok tercih edilen urunlerimize alalim.
            </p>

            <div style={{ marginTop: "2rem" }}>
              <Link href="/" className="not-found-btn" style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                padding: "14px 28px",
                borderRadius: "10px", fontWeight: "700", fontSize: "14px",
                textDecoration: "none", transition: "all 0.2s",
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
                Anasayfaya Don
              </Link>
            </div>
          </div>

          {/* Popular Products */}
          <div className="not-found-products" style={{ paddingTop: "3rem" }}>
            <div style={{ textAlign: "center", marginBottom: "2rem" }}>
              <h2 className="not-found-subtitle" style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: "700" }}>
                Populer Urunlerimiz
              </h2>
              <p className="not-found-subdesc" style={{ fontSize: "14px", marginTop: "4px" }}>
                Diger musterilerimizin en cok tercih ettigi modellere goz atin
              </p>
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: "20px",
            }}>
              {popularProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          </div>
        </Container>
      </main>
      <Footer />

      <style dangerouslySetInnerHTML={{ __html: `
        .not-found-main { background: var(--color-bg, #f9fafb); }
        .not-found-icon { background: rgba(212,175,55,0.1); color: #d4af37; }
        .not-found-title { color: var(--color-text, #1f2937); }
        .not-found-accent { color: #d4af37; }
        .not-found-desc { color: var(--color-text-secondary, #6b7280); }
        .not-found-btn { background: var(--color-text, #1f2937); color: var(--color-bg, white); }
        [data-theme="dark"] .not-found-btn { background: linear-gradient(135deg, #d4af37, #b8941f); color: #0a0a1a; }
        .not-found-products { border-top: 1px solid var(--color-border, #e5e7eb); }
        .not-found-subtitle { color: var(--color-text, #1f2937); }
        .not-found-subdesc { color: var(--color-text-secondary, #6b7280); }
      `}} />
    </>
  );
}
