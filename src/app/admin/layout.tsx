"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const ADMIN_PASS = "Bilge3550.";

const menuItems = [
  {
    label: "Dashboard", href: "/admin",
    icon: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /></>,
  },
  {
    label: "Siparişler", href: "/admin/siparisler",
    icon: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></>,
  },
  {
    label: "Ürünler", href: "/admin/urunler",
    icon: <><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></>,
  },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isAuth, setIsAuth] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const saved = sessionStorage.getItem("shelife-admin");
    if (saved === "true") setIsAuth(true);
  }, []);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleString("tr-TR", { day: "2-digit", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" }));
    };
    tick();
    const interval = setInterval(tick, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASS) {
      setIsAuth(true);
      sessionStorage.setItem("shelife-admin", "true");
    } else {
      setError("Yanlış şifre girdiniz.");
    }
  };

  if (!isAuth) {
    return (
      <div style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0a0a1a 0%, #12122a 50%, #0a0a1a 100%)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "1rem",
      }}>
        <div style={{
          width: "100%", maxWidth: "420px",
          background: "rgba(18, 18, 42, 0.8)",
          backdropFilter: "blur(20px)",
          borderRadius: "24px",
          border: "1px solid rgba(212,175,55,0.12)",
          padding: "40px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
        }}>
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <div style={{ margin: "0 auto 20px", display: "flex", justifyContent: "center" }}>
              <Image src="/logo-white.png" alt="SheLife" width={160} height={56} style={{ objectFit: "contain" }} />
            </div>
            <p style={{ fontSize: "13px", color: "#6b6b85", marginTop: "2px" }}>Yönetim paneline giriş yapın</p>
          </div>

          {error && (
            <div style={{
              background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)",
              color: "#f87171", fontSize: "13px", padding: "12px 16px", borderRadius: "12px",
              marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px",
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" /></svg>
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <label style={{ display: "block", fontSize: "12px", fontWeight: "600", color: "#a0a0b8", marginBottom: "8px" }}>Şifre</label>
            <input
              type="password" value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }}
              placeholder="••••••••"
              autoFocus
              style={{
                width: "100%", padding: "14px 16px",
                border: "1px solid rgba(212,175,55,0.15)",
                borderRadius: "12px", fontSize: "15px", outline: "none",
                background: "rgba(255,255,255,0.04)", color: "#f5f5f7",
                marginBottom: "20px",
                transition: "border-color 0.2s",
              }}
              onFocus={(e) => e.target.style.borderColor = "rgba(212,175,55,0.4)"}
              onBlur={(e) => e.target.style.borderColor = "rgba(212,175,55,0.15)"}
            />
            <button type="submit" style={{
              width: "100%", padding: "14px",
              background: "linear-gradient(135deg, #d4af37, #b8941f)",
              color: "#0a0a1a", border: "none",
              borderRadius: "12px", fontSize: "15px", fontWeight: "700", cursor: "pointer",
              boxShadow: "0 4px 16px rgba(212,175,55,0.3)",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}>
              Giriş Yap
            </button>
          </form>
        </div>
      </div>
    );
  }

  const pageTitle = menuItems.find((m) => m.href === pathname)?.label || "Dashboard";

  return (
    <div style={{ minHeight: "100vh", background: "#080816", color: "#f5f5f7", display: "flex" }}>
      {/* Sidebar Overlay (mobile) */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 40 }}
          className="admin-sidebar-overlay"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}
        style={{
          width: "260px", flexShrink: 0,
          background: "#0c0c1e",
          borderRight: "1px solid rgba(212,175,55,0.08)",
          display: "flex", flexDirection: "column",
          position: "fixed", top: 0, left: 0, bottom: 0, zIndex: 50,
          transform: sidebarOpen ? "translateX(0)" : undefined,
          transition: "transform 0.3s ease",
        }}
      >
        {/* Sidebar Header */}
        <div style={{
          padding: "24px 20px", borderBottom: "1px solid rgba(212,175,55,0.08)",
          display: "flex", alignItems: "center", gap: "12px",
        }}>
          <Image src="/logo-white.png" alt="SheLife" width={120} height={40} style={{ objectFit: "contain" }} />
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "16px 12px", display: "flex", flexDirection: "column", gap: "4px" }}>
          <div style={{ fontSize: "10px", fontWeight: "700", color: "#4a4a62", textTransform: "uppercase", letterSpacing: "1.5px", padding: "8px 12px", marginBottom: "4px" }}>
            Ana Menü
          </div>
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                style={{
                  display: "flex", alignItems: "center", gap: "12px",
                  padding: "12px 14px", borderRadius: "12px",
                  fontSize: "14px", fontWeight: isActive ? "700" : "500",
                  color: isActive ? "#d4af37" : "#8b8ba8",
                  background: isActive ? "rgba(212,175,55,0.08)" : "transparent",
                  textDecoration: "none", transition: "all 0.2s",
                  borderLeft: isActive ? "3px solid #d4af37" : "3px solid transparent",
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{item.icon}</svg>
                {item.label}
              </Link>
            );
          })}

          <div style={{ fontSize: "10px", fontWeight: "700", color: "#4a4a62", textTransform: "uppercase", letterSpacing: "1.5px", padding: "8px 12px", marginTop: "20px", marginBottom: "4px" }}>
            Hızlı Erişim
          </div>
          <Link href="/" target="_blank" style={{
            display: "flex", alignItems: "center", gap: "12px",
            padding: "12px 14px", borderRadius: "12px",
            fontSize: "14px", fontWeight: "500", color: "#8b8ba8",
            textDecoration: "none", borderLeft: "3px solid transparent",
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
            Siteyi Görüntüle
          </Link>
        </nav>

        {/* Sidebar Footer */}
        <div style={{
          padding: "16px 20px", borderTop: "1px solid rgba(212,175,55,0.08)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "32px", height: "32px", borderRadius: "8px",
              background: "rgba(212,175,55,0.12)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d4af37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
            </div>
            <div>
              <div style={{ fontSize: "12px", fontWeight: "600", color: "#f5f5f7" }}>Admin</div>
              <div style={{ fontSize: "10px", color: "#6b6b85" }}>Yönetici</div>
            </div>
          </div>
          <button
            onClick={() => { sessionStorage.removeItem("shelife-admin"); setIsAuth(false); }}
            title="Çıkış Yap"
            style={{
              padding: "8px", borderRadius: "8px", cursor: "pointer",
              background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.15)",
              color: "#f87171", display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="admin-main" style={{ flex: 1, marginLeft: "260px", display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        {/* Top Bar */}
        <header style={{
          background: "rgba(8, 8, 22, 0.8)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(212,175,55,0.06)",
          padding: "0 32px", height: "64px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          position: "sticky", top: 0, zIndex: 30,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            {/* Mobile hamburger */}
            <button
              className="admin-hamburger"
              onClick={() => setSidebarOpen(true)}
              style={{
                display: "none", padding: "8px", borderRadius: "8px", cursor: "pointer",
                background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.15)",
                color: "#d4af37",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
            </button>
            <div>
              <h1 style={{ fontSize: "18px", fontWeight: "700", color: "#f5f5f7", margin: 0 }}>{pageTitle}</h1>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <span style={{ fontSize: "12px", color: "#6b6b85" }}>{currentTime}</span>
            <div style={{
              width: "8px", height: "8px", borderRadius: "50%",
              background: "#10b981", boxShadow: "0 0 8px rgba(16,185,129,0.4)",
            }} />
          </div>
        </header>

        {/* Page Content */}
        <main style={{ flex: 1, padding: "28px 32px" }}>
          {children}
        </main>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 768px) {
          .admin-sidebar {
            transform: translateX(-100%);
          }
          .admin-sidebar.open {
            transform: translateX(0) !important;
          }
          .admin-main {
            margin-left: 0 !important;
          }
          .admin-main > header {
            padding: 0 16px !important;
          }
          .admin-main > main {
            padding: 20px 16px !important;
          }
          .admin-hamburger {
            display: flex !important;
          }
        }
      `}} />
    </div>
  );
}
