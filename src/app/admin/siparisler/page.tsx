"use client";

import { useState, useEffect } from "react";

interface Order {
  id: string;
  productName: string;
  price: number;
  doorText: string;
  doorNumber?: string;
  selectedSize?: string;
  selectedColor?: string;
  status: "hazirlaniyor" | "kargoda" | "teslim-edildi";
  date: string;
  address?: string;
  city?: string;
  userName?: string;
  userEmail?: string;
}

const statusOptions = [
  { value: "hazirlaniyor", label: "Hazırlanıyor", color: "#3b82f6", bg: "rgba(59,130,246,0.1)", border: "rgba(59,130,246,0.2)" },
  { value: "kargoda", label: "Kargoda", color: "#8b5cf6", bg: "rgba(139,92,246,0.1)", border: "rgba(139,92,246,0.2)" },
  { value: "teslim-edildi", label: "Teslim Edildi", color: "#10b981", bg: "rgba(16,185,129,0.1)", border: "rgba(16,185,129,0.2)" },
];

export default function AdminSiparislerPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("shelife-users") || "[]");
    let allOrders: Order[] = [];
    for (const user of users) {
      const userOrders = JSON.parse(localStorage.getItem(`shelife-orders-${user.id}`) || "[]");
      const enriched = userOrders.map((o: Order) => ({ ...o, userName: user.name, userEmail: user.email }));
      allOrders = [...allOrders, ...enriched];
    }
    const sessionOrders = JSON.parse(localStorage.getItem("shelife-orders") || "[]");
    if (sessionOrders.length > 0 && allOrders.length === 0) allOrders = sessionOrders;
    allOrders.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setOrders(allOrders);
  }, []);

  const updateStatus = (orderId: string, newStatus: Order["status"]) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)));
    const users = JSON.parse(localStorage.getItem("shelife-users") || "[]");
    for (const user of users) {
      const key = `shelife-orders-${user.id}`;
      const userOrders = JSON.parse(localStorage.getItem(key) || "[]");
      const updated = userOrders.map((o: Order) => o.id === orderId ? { ...o, status: newStatus } : o);
      localStorage.setItem(key, JSON.stringify(updated));
    }
    const sessionOrders = JSON.parse(localStorage.getItem("shelife-orders") || "[]");
    if (sessionOrders.length > 0) {
      const updated = sessionOrders.map((o: Order) => o.id === orderId ? { ...o, status: newStatus } : o);
      localStorage.setItem("shelife-orders", JSON.stringify(updated));
    }
  };

  const deleteOrder = (orderId: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
    const sessionOrders = JSON.parse(localStorage.getItem("shelife-orders") || "[]");
    localStorage.setItem("shelife-orders", JSON.stringify(sessionOrders.filter((o: Order) => o.id !== orderId)));
    const users = JSON.parse(localStorage.getItem("shelife-users") || "[]");
    for (const user of users) {
      const key = `shelife-orders-${user.id}`;
      const userOrders = JSON.parse(localStorage.getItem(key) || "[]");
      localStorage.setItem(key, JSON.stringify(userOrders.filter((o: Order) => o.id !== orderId)));
    }
    setSelectedOrder(null);
  };

  const filtered = orders
    .filter((o) => filter === "all" || o.status === filter)
    .filter((o) => !search || o.doorText.toLowerCase().includes(search.toLowerCase()) || o.productName.toLowerCase().includes(search.toLowerCase()) || (o.userName || "").toLowerCase().includes(search.toLowerCase()));

  const counts = {
    all: orders.length,
    hazirlaniyor: orders.filter((o) => o.status === "hazirlaniyor").length,
    kargoda: orders.filter((o) => o.status === "kargoda").length,
    "teslim-edildi": orders.filter((o) => o.status === "teslim-edildi").length,
  };

  return (
    <div>
      <div style={{ marginBottom: "24px" }}>
        <p style={{ fontSize: "14px", color: "#6b6b85", marginTop: "4px" }}>
          Gelen siparişleri yönetin ve durumlarını güncelleyin.
        </p>
      </div>

      {/* Stats */}
      <div className="order-stats-row" style={{ display: "flex", gap: "12px", marginBottom: "24px", flexWrap: "wrap" }}>
        {[
          { key: "all", label: "Tümü", color: "#d4af37", count: counts.all },
          { key: "hazirlaniyor", label: "Hazırlanıyor", color: "#3b82f6", count: counts.hazirlaniyor },
          { key: "kargoda", label: "Kargoda", color: "#8b5cf6", count: counts.kargoda },
          { key: "teslim-edildi", label: "Teslim Edildi", color: "#10b981", count: counts["teslim-edildi"] },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            style={{
              padding: "12px 20px", borderRadius: "14px", cursor: "pointer",
              fontSize: "13px", fontWeight: filter === tab.key ? "700" : "500",
              color: filter === tab.key ? tab.color : "#6b6b85",
              background: filter === tab.key ? `${tab.color}12` : "#0e0e22",
              border: filter === tab.key ? `1px solid ${tab.color}30` : "1px solid rgba(255,255,255,0.04)",
              display: "flex", alignItems: "center", gap: "8px",
              transition: "all 0.2s",
            }}
          >
            {tab.label}
            <span style={{
              fontSize: "11px", fontWeight: "800", padding: "2px 8px", borderRadius: "20px",
              background: `${tab.color}18`, color: tab.color,
            }}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div style={{ marginBottom: "20px" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: "10px",
          background: "#0e0e22", borderRadius: "12px",
          border: "1px solid rgba(212,175,55,0.08)",
          padding: "0 16px", maxWidth: "400px",
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b6b85" strokeWidth="2"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
          <input
            type="text" placeholder="Sipariş, müşteri veya ürün ara..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: 1, padding: "14px 0", fontSize: "14px",
              background: "transparent", border: "none", outline: "none",
              color: "#f5f5f7",
            }}
          />
          {search && (
            <button onClick={() => setSearch("")} style={{ background: "none", border: "none", color: "#6b6b85", cursor: "pointer", padding: "4px" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            </button>
          )}
        </div>
      </div>

      {/* Orders List */}
      {filtered.length === 0 ? (
        <div style={{
          background: "#0e0e22", borderRadius: "16px",
          border: "1px solid rgba(212,175,55,0.08)",
          textAlign: "center", padding: "60px 20px",
        }}>
          <div style={{ fontSize: "48px", marginBottom: "12px", opacity: 0.4 }}>📦</div>
          <p style={{ fontSize: "15px", fontWeight: "600", color: "#f5f5f7", marginBottom: "4px" }}>
            {search ? "Sonuç bulunamadı" : "Henüz sipariş yok"}
          </p>
          <p style={{ fontSize: "13px", color: "#6b6b85" }}>
            {search ? "Farklı bir arama terimi deneyin." : "Siparişler burada görünecek."}
          </p>
        </div>
      ) : (
        <div style={{
          background: "#0e0e22", borderRadius: "16px",
          border: "1px solid rgba(212,175,55,0.08)",
          overflow: "hidden",
        }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(212,175,55,0.06)" }}>
                  <th style={{ textAlign: "left", padding: "14px 16px", color: "#4a4a62", fontWeight: "700", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Sipariş</th>
                  <th style={{ textAlign: "left", padding: "14px 16px", color: "#4a4a62", fontWeight: "700", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Müşteri</th>
                  <th style={{ textAlign: "left", padding: "14px 16px", color: "#4a4a62", fontWeight: "700", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.5px" }}>İsimlik</th>
                  <th style={{ textAlign: "left", padding: "14px 16px", color: "#4a4a62", fontWeight: "700", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Detaylar</th>
                  <th style={{ textAlign: "left", padding: "14px 16px", color: "#4a4a62", fontWeight: "700", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Tutar</th>
                  <th style={{ textAlign: "left", padding: "14px 16px", color: "#4a4a62", fontWeight: "700", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Tarih</th>
                  <th style={{ textAlign: "left", padding: "14px 16px", color: "#4a4a62", fontWeight: "700", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Durum</th>
                  <th style={{ textAlign: "right", padding: "14px 16px", color: "#4a4a62", fontWeight: "700", fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.5px" }}>İşlem</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((order) => {
                  const status = statusOptions.find((s) => s.value === order.status) || statusOptions[0];
                  return (
                    <tr key={order.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.02)", transition: "background 0.2s" }}>
                      <td style={{ padding: "14px 16px" }}>
                        <span style={{
                          fontSize: "12px", fontWeight: "700", color: "#a0a0b8",
                          background: "rgba(255,255,255,0.03)", padding: "4px 8px", borderRadius: "6px",
                          fontFamily: "monospace",
                        }}>
                          #{order.id.slice(-6)}
                        </span>
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <div style={{ fontSize: "13px", fontWeight: "600", color: "#f5f5f7" }}>{order.userName || "Misafir"}</div>
                        {order.city && <div style={{ fontSize: "11px", color: "#6b6b85", marginTop: "2px" }}>{order.city}</div>}
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <span style={{ color: "#d4af37", fontWeight: "700", fontSize: "14px" }}>{order.doorText}</span>
                        <span style={{ color: "#6b6b85", marginLeft: "8px", fontSize: "12px" }}>No: {order.doorNumber}</span>
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <div style={{ fontSize: "12px", color: "#8b8ba8" }}>{order.selectedSize || "-"}</div>
                        <div style={{ fontSize: "11px", color: "#6b6b85" }}>{order.selectedColor || "-"}</div>
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <span style={{ fontSize: "15px", fontWeight: "800", color: "#d4af37" }}>{order.price} TL</span>
                      </td>
                      <td style={{ padding: "14px 16px", color: "#6b6b85", fontSize: "12px" }}>
                        <div>{new Date(order.date).toLocaleDateString("tr-TR")}</div>
                        <div style={{ fontSize: "10px", color: "#4a4a62", marginTop: "2px" }}>
                          {new Date(order.date).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" })}
                        </div>
                      </td>
                      <td style={{ padding: "14px 16px" }}>
                        <select
                          value={order.status}
                          onChange={(e) => updateStatus(order.id, e.target.value as Order["status"])}
                          style={{
                            padding: "6px 12px", borderRadius: "10px",
                            fontSize: "11px", fontWeight: "700",
                            color: status.color, background: status.bg,
                            border: `1px solid ${status.border}`,
                            cursor: "pointer", outline: "none",
                          }}
                        >
                          {statusOptions.map((s) => (
                            <option key={s.value} value={s.value} style={{ background: "#12122a", color: "#f5f5f7" }}>
                              {s.label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td style={{ padding: "14px 16px", textAlign: "right" }}>
                        <div style={{ display: "flex", gap: "6px", justifyContent: "flex-end" }}>
                          <button
                            onClick={() => setSelectedOrder(order)}
                            title="Detayları Gör"
                            style={{
                              padding: "6px 8px", borderRadius: "8px", cursor: "pointer",
                              background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.12)",
                              color: "#d4af37", display: "flex", alignItems: "center",
                            }}
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                          </button>
                          <button
                            onClick={() => { if (confirm("Siparişi silmek istediğinize emin misiniz?")) deleteOrder(order.id); }}
                            title="Sil"
                            style={{
                              padding: "6px 8px", borderRadius: "8px", cursor: "pointer",
                              background: "rgba(239,68,68,0.06)", border: "1px solid rgba(239,68,68,0.12)",
                              color: "#f87171", display: "flex", alignItems: "center",
                            }}
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 100,
          display: "flex", alignItems: "center", justifyContent: "center",
          background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)",
          padding: "20px",
        }} onClick={() => setSelectedOrder(null)}>
          <div onClick={(e) => e.stopPropagation()} style={{
            background: "#0e0e22", borderRadius: "20px",
            border: "1px solid rgba(212,175,55,0.12)",
            padding: "28px", maxWidth: "480px", width: "100%",
            boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
              <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#f5f5f7", margin: 0 }}>Sipariş Detayı</h3>
              <button onClick={() => setSelectedOrder(null)} style={{
                padding: "6px", borderRadius: "8px", cursor: "pointer",
                background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)", color: "#6b6b85",
              }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>

            <div style={{ display: "grid", gap: "16px" }}>
              {[
                { label: "Sipariş No", value: `#${selectedOrder.id.slice(-6)}` },
                { label: "Müşteri", value: selectedOrder.userName || "Misafir" },
                { label: "E-posta", value: selectedOrder.userEmail || "-" },
                { label: "Ürün", value: selectedOrder.productName },
                { label: "İsimlik", value: selectedOrder.doorText },
                { label: "Kapı No", value: selectedOrder.doorNumber || "-" },
                { label: "Boyut", value: selectedOrder.selectedSize || "-" },
                { label: "Renk", value: selectedOrder.selectedColor || "-" },
                { label: "Şehir", value: selectedOrder.city || "-" },
                { label: "Adres", value: selectedOrder.address || "-" },
                { label: "Tarih", value: new Date(selectedOrder.date).toLocaleString("tr-TR") },
              ].map((row) => (
                <div key={row.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                  <span style={{ fontSize: "12px", color: "#6b6b85", fontWeight: "600" }}>{row.label}</span>
                  <span style={{ fontSize: "13px", color: "#f5f5f7", fontWeight: "500" }}>{row.value}</span>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0" }}>
                <span style={{ fontSize: "14px", color: "#f5f5f7", fontWeight: "700" }}>Toplam Tutar</span>
                <span style={{ fontSize: "22px", color: "#d4af37", fontWeight: "800" }}>{selectedOrder.price} TL</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
