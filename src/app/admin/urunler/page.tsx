"use client";

import { useState, useEffect } from "react";
import { products as defaultProducts, type Product } from "@/lib/data/products";

export default function AdminUrunlerPage() {
  const [search, setSearch] = useState("");
  const [view, setView] = useState<"grid" | "table">("table");
  const [localProducts, setLocalProducts] = useState<Product[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("shelife-products-custom");
    if (saved) {
      setLocalProducts(JSON.parse(saved));
    } else {
      setLocalProducts(defaultProducts);
    }
  }, []);

  const filtered = localProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) || p.slug.includes(search.toLowerCase())
  );

  const deleteProduct = (id: number) => {
    if (!confirm("Bu ürünü silmek istediğinize emin misiniz?")) return;
    const updated = localProducts.filter((p) => p.id !== id);
    setLocalProducts(updated);
    localStorage.setItem("shelife-products-custom", JSON.stringify(updated));
  };

  return (
    <div>
      <div style={{ marginBottom: "24px" }}>
        <p style={{ fontSize: "14px", color: "#6b6b85", marginTop: "4px" }}>
          Mağazanızdaki ürünleri yönetin.
        </p>
      </div>

      {/* Toolbar */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        marginBottom: "20px", flexWrap: "wrap", gap: "12px",
      }}>
        {/* Search */}
        <div style={{
          display: "flex", alignItems: "center", gap: "10px",
          background: "#0e0e22", borderRadius: "12px",
          border: "1px solid rgba(212,175,55,0.08)",
          padding: "0 16px", width: "320px", maxWidth: "100%",
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b6b85" strokeWidth="2"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
          <input
            type="text" placeholder="Ürün ara..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: 1, padding: "12px 0", fontSize: "14px",
              background: "transparent", border: "none", outline: "none", color: "#f5f5f7",
            }}
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "12px", color: "#6b6b85" }}>{filtered.length} ürün</span>

          {/* View Toggle */}
          <div style={{
            display: "flex", background: "#0e0e22", borderRadius: "10px",
            border: "1px solid rgba(212,175,55,0.08)", overflow: "hidden",
          }}>
            <button
              onClick={() => setView("table")}
              style={{
                padding: "8px 12px", cursor: "pointer", border: "none",
                background: view === "table" ? "rgba(212,175,55,0.1)" : "transparent",
                color: view === "table" ? "#d4af37" : "#6b6b85",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" /></svg>
            </button>
            <button
              onClick={() => setView("grid")}
              style={{
                padding: "8px 12px", cursor: "pointer", border: "none",
                background: view === "grid" ? "rgba(212,175,55,0.1)" : "transparent",
                color: view === "grid" ? "#d4af37" : "#6b6b85",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /></svg>
            </button>
          </div>
        </div>
      </div>

      {/* Grid View */}
      {view === "grid" ? (
        <div className="admin-product-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
          {filtered.map((p) => (
            <div key={p.id} style={{
              background: "#0e0e22", borderRadius: "16px",
              border: "1px solid rgba(212,175,55,0.08)",
              overflow: "hidden", transition: "border-color 0.2s",
            }}>
              <div style={{ position: "relative", aspectRatio: "1", background: "#080816" }}>
                <img src={p.image} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                {p.badge && (
                  <span style={{
                    position: "absolute", top: "10px", left: "10px",
                    fontSize: "10px", fontWeight: "700", padding: "4px 10px", borderRadius: "8px",
                    background: "rgba(212,175,55,0.9)", color: "#0a0a1a",
                  }}>
                    {p.badge}
                  </span>
                )}
                <div style={{
                  position: "absolute", top: "10px", right: "10px",
                  fontSize: "10px", fontWeight: "700", padding: "4px 8px", borderRadius: "6px",
                  background: "rgba(0,0,0,0.6)", color: "#f5f5f7", backdropFilter: "blur(4px)",
                }}>
                  #{p.id}
                </div>
              </div>
              <div style={{ padding: "16px" }}>
                <div style={{
                  fontSize: "13px", fontWeight: "600", color: "#f5f5f7",
                  marginBottom: "8px", lineHeight: "1.3",
                  display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
                }}>
                  {p.name}
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                  <div>
                    <span style={{ fontSize: "18px", fontWeight: "800", color: "#d4af37" }}>{p.price} TL</span>
                    <span style={{ fontSize: "11px", color: "#6b6b85", textDecoration: "line-through", marginLeft: "6px" }}>{p.oldPrice} TL</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="#f59e0b"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                    <span style={{ fontSize: "12px", color: "#f59e0b", fontWeight: "600" }}>{p.rating}</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "6px" }}>
                  <button
                    onClick={() => deleteProduct(p.id)}
                    style={{
                      flex: 1, padding: "8px", borderRadius: "8px", cursor: "pointer",
                      fontSize: "11px", fontWeight: "600",
                      background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.15)",
                      color: "#f87171",
                    }}
                  >
                    Sil
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Table View */
        <div style={{
          background: "#0e0e22", borderRadius: "16px",
          border: "1px solid rgba(212,175,55,0.08)", overflow: "hidden",
        }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(212,175,55,0.06)" }}>
                  {["ID", "Görsel", "Ürün Adı", "Fiyat", "Eski Fiyat", "Puan", "Yorum", "Badge", "İşlem"].map((h) => (
                    <th key={h} style={{
                      textAlign: h === "İşlem" ? "right" : "left",
                      padding: "14px 16px", color: "#4a4a62", fontWeight: "700",
                      fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.5px",
                    }}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.02)" }}>
                    <td style={{ padding: "12px 16px" }}>
                      <span style={{ fontSize: "12px", fontWeight: "700", color: "#6b6b85" }}>#{p.id}</span>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <div style={{
                        width: "48px", height: "48px", borderRadius: "10px",
                        overflow: "hidden", border: "1px solid rgba(212,175,55,0.08)",
                      }}>
                        <img src={p.image} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      </div>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <div style={{ fontSize: "13px", fontWeight: "600", color: "#f5f5f7", maxWidth: "250px" }}>
                        {p.name}
                      </div>
                      <div style={{ fontSize: "11px", color: "#4a4a62", marginTop: "2px", fontFamily: "monospace" }}>
                        {p.slug}
                      </div>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <span style={{ fontSize: "15px", fontWeight: "800", color: "#d4af37" }}>{p.price} TL</span>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <span style={{ fontSize: "13px", color: "#6b6b85", textDecoration: "line-through" }}>{p.oldPrice} TL</span>
                    </td>
                    <td style={{ padding: "12px 16px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                        <span style={{ fontSize: "13px", fontWeight: "600", color: "#f59e0b" }}>{p.rating}</span>
                      </div>
                    </td>
                    <td style={{ padding: "12px 16px", color: "#6b6b85" }}>{p.reviewCount}</td>
                    <td style={{ padding: "12px 16px" }}>
                      {p.badge ? (
                        <span style={{
                          fontSize: "10px", fontWeight: "700", padding: "4px 10px", borderRadius: "20px",
                          background: "rgba(212,175,55,0.08)", color: "#d4af37",
                          border: "1px solid rgba(212,175,55,0.15)",
                        }}>
                          {p.badge}
                        </span>
                      ) : (
                        <span style={{ fontSize: "11px", color: "#4a4a62" }}>-</span>
                      )}
                    </td>
                    <td style={{ padding: "12px 16px", textAlign: "right" }}>
                      <button
                        onClick={() => deleteProduct(p.id)}
                        style={{
                          padding: "6px 8px", borderRadius: "8px", cursor: "pointer",
                          background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.12)",
                          color: "#f87171", display: "flex", alignItems: "center", marginLeft: "auto",
                        }}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 1024px) {
          .admin-product-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 768px) {
          .admin-product-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 480px) {
          .admin-product-grid { grid-template-columns: 1fr !important; }
        }
      `}} />
    </div>
  );
}
