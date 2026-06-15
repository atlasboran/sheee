"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import { useAuth } from "@/components/AuthContext";
import { useTheme } from "@/components/ThemeContext";

const menuItems = [
  { label: "Dashboard", href: "/hesabim", icon: <><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></> },
  { label: "Siparislerim", href: "/hesabim/siparislerim", icon: <><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></> },
  { label: "Profilim", href: "/hesabim/profil", icon: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></> },
];

export default function HesabimLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoggedIn, logout } = useAuth();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoggedIn) router.push("/giris-yap");
  }, [isLoggedIn, router]);

  if (!isLoggedIn) return null;

  return (
    <>
      <Header />
      <main style={{
        minHeight: "80vh",
        background: isDark ? "#0a0a1a" : "#f9fafb",
        paddingTop: "10rem",
        paddingBottom: "3rem",
      }}>
        <Container>
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "24px" }} className="account-grid">
            {/* Sidebar */}
            <div style={{
              background: isDark ? "#12122a" : "white",
              borderRadius: "16px",
              border: isDark ? "1px solid rgba(212,175,55,0.12)" : "1px solid #e5e7eb",
              padding: "20px",
              boxShadow: isDark ? "0 4px 20px rgba(0,0,0,0.3)" : "0 4px 12px rgba(0,0,0,0.03)",
            }}>
              {/* User Info */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px", paddingBottom: "16px", borderBottom: isDark ? "1px solid rgba(212,175,55,0.1)" : "1px solid #e5e7eb" }}>
                <div style={{
                  width: "48px", height: "48px", borderRadius: "50%",
                  background: isDark ? "linear-gradient(135deg, #d4af37, #b8941f)" : "linear-gradient(135deg, #f27a1a, #e55d0a)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: isDark ? "#0a0a1a" : "white", fontSize: "18px", fontWeight: "700",
                }}>
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </div>
                <div>
                  <div style={{ fontSize: "14px", fontWeight: "700", color: isDark ? "#f5f5f7" : "#1f2937" }}>{user?.name}</div>
                  <div style={{ fontSize: "11px", color: isDark ? "#6b6b85" : "#6b7280" }}>{user?.email}</div>
                </div>
              </div>

              {/* Menu */}
              <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }} className="account-menu">
                {menuItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link key={item.href} href={item.href} style={{
                      display: "flex", alignItems: "center", gap: "10px",
                      padding: "10px 14px", borderRadius: "10px",
                      fontSize: "13px", fontWeight: isActive ? "700" : "500",
                      color: isActive ? (isDark ? "#d4af37" : "#f27a1a") : (isDark ? "#a0a0b8" : "#4b5563"),
                      background: isActive ? (isDark ? "rgba(212,175,55,0.1)" : "rgba(242,122,26,0.06)") : "transparent",
                      textDecoration: "none", transition: "all 0.2s",
                      flex: "1", minWidth: "120px",
                    }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">{item.icon}</svg>
                      {item.label}
                    </Link>
                  );
                })}
                <button onClick={() => { logout(); router.push("/"); }} style={{
                  display: "flex", alignItems: "center", gap: "10px",
                  padding: "10px 14px", borderRadius: "10px",
                  fontSize: "13px", fontWeight: "500",
                  color: "#ef4444", background: "transparent",
                  border: "none", cursor: "pointer", flex: "1", minWidth: "120px",
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                  Cikis Yap
                </button>
              </div>
            </div>

            {/* Content */}
            <div>
              {children}
            </div>
          </div>
        </Container>
      </main>
      <Footer />

      <style dangerouslySetInnerHTML={{ __html: `
        @media (min-width: 768px) {
          .account-grid { grid-template-columns: 280px 1fr !important; }
          .account-menu { flex-direction: column !important; }
        }
      `}} />
    </>
  );
}
