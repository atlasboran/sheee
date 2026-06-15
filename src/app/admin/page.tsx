"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { products } from "@/lib/data/products";

interface Order {
  id: string;
  productName: string;
  price: number;
  doorText: string;
  doorNumber?: string;
  selectedSize?: string;
  selectedColor?: string;
  status: string;
  date: string;
  userName?: string;
}

export default function AdminDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [todayOrders, setTodayOrders] = useState(0);

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("shelife-users") || "[]");
    let allOrders: Order[] = [];
    for (const user of users) {
      const userOrders = JSON.parse(localStorage.getItem(`shelife-orders-${user.id}`) || "[]");
      const enriched = userOrders.map((o: Order) => ({ ...o, userName: user.name }));
      allOrders = [...allOrders, ...enriched];
    }
    const sessionOrders = JSON.parse(localStorage.getItem("shelife-orders") || "[]");
    if (sessionOrders.length > 0 && allOrders.length === 0) allOrders = sessionOrders;
    allOrders.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setOrders(allOrders);

    const today = new Date().toDateString();
    setTodayOrders(allOrders.filter((o) => new Date(o.date).toDateString() === today).length);
  }, []);

  const totalRevenue = orders.reduce((sum, o) => sum + (o.price || 0), 0);
  const pendingOrders = orders.filter((o) => o.status === "hazirlaniyor").length;

  const stats = [
    {
      label: "Toplam Gelir", value: `${totalRevenue.toLocaleString("tr-TR")} TL`,
      sub: "Tüm zamanlar",
      color: "#10b981", gradient: "linear-gradient(135deg, rgba(16,185,129,0.12), rgba(16,185,129,0.04))",
      borderColor: "rgba(16,185,129,0.2)",
      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>,
    },
    {
      label: "Toplam Sipariş", value: orders.length.toString(),
      sub: `${todayOrders} yeni bugün`,
      color: "#3b82f6", gradient: "linear-gradient(135deg, rgba(59,130,246,0.12), rgba(59,130,246,0.04))",
      borderColor: "rgba(59,130,246,0.2)",
      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /></svg>,
    },
    {
      label: "Bekleyen", value: pendingOrders.toString(),
      sub: "Hazırlanıyor",
      color: "#f59e0b", gradient: "linear-gradient(135deg, rgba(245,158,11,0.12), rgba(245,158,11,0.04))",
      borderColor: "rgba(245,158,11,0.2)",
      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>,
    },
    {
      label: "Toplam Ürün", value: products.length.toString(),
      sub: "Aktif ürün",
      color: "#8b5cf6", gradient: "linear-gradient(135deg, rgba(139,92,246,0.12), rgba(139,92,246,0.04))",
      borderColor: "rgba(139,92,246,0.2)",
      icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /></svg>,
    },
  ];

  const statusLabel = (s: string) => {
    if (s === "hazirlaniyor") return { text: "Hazırlanıyor", color: "#3b82f6", bg: "rgba(59,130,246,0.1)" };
    if (s === "kargoda") return { text: "Kargoda", color: "#8b5cf6", bg: "rgba(139,92,246,0.1)" };
    return { text: "Teslim Edildi", color: "#10b981", bg: "rgba(16,185,129,0.1)" };
  };

  return (
    <div>
      {/* Welcome */}
      <div style={{ marginBottom: "28px" }}>
        <p style={{ fontSize: "14px", color: "#6b6b85", marginTop: "4px" }}>
          Mağazanızın genel durumunu buradan takip edebilirsiniz.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="admin-stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "28px" }}>
        {stats.map((stat) => (
          <div key={stat.label} style={{
            background: stat.gradient,
            borderRadius: "16px",
            border: `1px solid ${stat.borderColor}`,
            padding: "20px",
            transition: "transform 0.2s",
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
              <span style={{ fontSize: "13px", color: "#8b8ba8", fontWeight: "600" }}>{stat.label}</span>
              <div style={{
                width: "40px", height: "40px", borderRadius: "12px",
                background: `${stat.color}15`, display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {stat.icon}
              </div>
            </div>
            <div style={{ fontSize: "28px", fontWeight: "800", color: "#f5f5f7", letterSpacing: "-0.5px", marginBottom: "4px" }}>{stat.value}</div>
            <div style={{ fontSize: "12px", color: "#6b6b85" }}>{stat.sub}</div>
          </div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="admin-two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        {/* Recent Orders */}
        <div style={{
          background: "#0e0e22",
          borderRadius: "16px",
          border: "1px solid rgba(212,175,55,0.08)",
          overflow: "hidden",
        }}>
          <div style={{
            padding: "20px 24px",
            borderBottom: "1px solid rgba(212,175,55,0.06)",
            display: "flex", alignItems: "center", justifyContent: "space-between",
          }}>
            <h3 style={{ fontSize: "15px", fontWeight: "700", color: "#f5f5f7", margin: 0 }}>Son Siparişler</h3>
            <Link href="/admin/siparisler" style={{
              fontSize: "12px", color: "#d4af37", textDecoration: "none", fontWeight: "600",
              display: "flex", alignItems: "center", gap: "4px",
            }}>
              Tümünü Gör
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
            </Link>
          </div>
          <div style={{ padding: "8px 12px" }}>
            {orders.length === 0 ? (
              <div style={{ textAlign: "center", padding: "40px 20px" }}>
                <div style={{ fontSize: "32px", marginBottom: "8px", opacity: 0.5 }}>📦</div>
                <p style={{ fontSize: "13px", color: "#6b6b85" }}>Henüz sipariş yok</p>
              </div>
            ) : (
              orders.slice(0, 6).map((order) => {
                const st = statusLabel(order.status);
                return (
                  <div key={order.id} style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "14px 12px", borderRadius: "12px",
                    transition: "background 0.2s",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "14px", flex: 1, minWidth: 0 }}>
                      <div style={{
                        width: "40px", height: "40px", borderRadius: "10px",
                        background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.1)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "11px", fontWeight: "700", color: "#d4af37", flexShrink: 0,
                      }}>
                        #{order.id.slice(-4)}
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{
                          fontSize: "13px", fontWeight: "600", color: "#f5f5f7",
                          overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                        }}>
                          {order.doorText} <span style={{ color: "#6b6b85", fontWeight: "400" }}>- No: {order.doorNumber}</span>
                        </div>
                        <div style={{ fontSize: "11px", color: "#6b6b85" }}>
                          {order.userName || "Misafir"} · {new Date(order.date).toLocaleDateString("tr-TR")}
                        </div>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", flexShrink: 0 }}>
                      <span style={{ fontSize: "14px", fontWeight: "700", color: "#d4af37" }}>{order.price} TL</span>
                      <span style={{
                        fontSize: "10px", fontWeight: "700", padding: "4px 10px", borderRadius: "20px",
                        color: st.color, background: st.bg,
                      }}>
                        {st.text}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Top Products */}
        <div style={{
          background: "#0e0e22",
          borderRadius: "16px",
          border: "1px solid rgba(212,175,55,0.08)",
          overflow: "hidden",
        }}>
          <div style={{
            padding: "20px 24px",
            borderBottom: "1px solid rgba(212,175,55,0.06)",
            display: "flex", alignItems: "center", justifyContent: "space-between",
          }}>
            <h3 style={{ fontSize: "15px", fontWeight: "700", color: "#f5f5f7", margin: 0 }}>Popüler Ürünler</h3>
            <Link href="/admin/urunler" style={{
              fontSize: "12px", color: "#d4af37", textDecoration: "none", fontWeight: "600",
              display: "flex", alignItems: "center", gap: "4px",
            }}>
              Tümünü Gör
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
            </Link>
          </div>
          <div style={{ padding: "8px 12px" }}>
            {products.slice(0, 6).map((p, i) => (
              <div key={p.id} style={{
                display: "flex", alignItems: "center", gap: "14px",
                padding: "12px",
                borderRadius: "12px",
              }}>
                <span style={{ fontSize: "12px", fontWeight: "800", color: "#4a4a62", width: "20px" }}>
                  {(i + 1).toString().padStart(2, "0")}
                </span>
                <div style={{
                  width: "44px", height: "44px", borderRadius: "10px",
                  overflow: "hidden", flexShrink: 0,
                  border: "1px solid rgba(212,175,55,0.1)",
                }}>
                  <img src={p.image} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontSize: "13px", fontWeight: "600", color: "#f5f5f7",
                    overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                  }}>
                    {p.name}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "2px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "3px" }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="#f59e0b"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                      <span style={{ fontSize: "11px", color: "#f59e0b", fontWeight: "600" }}>{p.rating}</span>
                    </div>
                    <span style={{ fontSize: "11px", color: "#6b6b85" }}>{p.reviewCount} yorum</span>
                  </div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: "14px", fontWeight: "700", color: "#d4af37" }}>{p.price} TL</div>
                  <div style={{ fontSize: "10px", color: "#6b6b85", textDecoration: "line-through" }}>{p.oldPrice} TL</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 1024px) {
          .admin-stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .admin-two-col { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .admin-stats-grid { grid-template-columns: 1fr !important; }
        }
      `}} />
    </div>
  );
}
