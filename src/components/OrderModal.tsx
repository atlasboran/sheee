"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/components/ThemeContext";
import { useAuth } from "@/components/AuthContext";
import type { Product } from "@/lib/data/products";
import { siteInfo } from "@/lib/data/products";

interface OrderModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

const steps = [
  { id: 1, title: "Kisiselestirme" },
  { id: 2, title: "Bilgiler" },
  { id: 3, title: "Odeme & Onay" },
];

export default function OrderModal({ product, isOpen, onClose }: OrderModalProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { addOrder } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    doorText: "",
    doorNumber: "",
    address: "",
    city: "",
    paymentMethod: "kapida-nakit",
    note: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (step: number): boolean => {
    const newErrors: Record<string, string> = {};
    if (step === 1) {
      if (!formData.doorText.trim()) newErrors.doorText = "Soyisim zorunludur";
      if (!formData.doorNumber.trim()) newErrors.doorNumber = "Kapi numarasi zorunludur";
    } else if (step === 2) {
      if (!formData.fullName.trim()) newErrors.fullName = "Ad soyad zorunludur";
      if (!formData.phone.trim()) newErrors.phone = "Telefon zorunludur";
      if (!formData.city.trim()) newErrors.city = "Sehir zorunludur";
      if (!formData.address.trim()) newErrors.address = "Adres zorunludur";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validate(currentStep)) {
      setCurrentStep((s) => Math.min(s + 1, 3));
    }
  };

  const prevStep = () => setCurrentStep((s) => Math.max(s - 1, 1));

  const handleSubmit = () => {
    if (!product) return;
    if (!validate(currentStep)) return;

    const id = "SHL-" + Date.now().toString().slice(-6);
    setOrderId(id);

    addOrder({
      productName: product.name,
      productImage: product.image,
      price: product.price,
      doorText: formData.doorText,
      doorNumber: formData.doorNumber,
      address: formData.address,
      city: formData.city,
    });

    // WhatsApp bildirim (arka planda)
    const whatsappText = encodeURIComponent(
      `Yeni Siparis! #${id}\n\n` +
      `Urun: ${product.name} (${product.price} TL)\n` +
      `Ad Soyad: ${formData.fullName}\n` +
      `Telefon: ${formData.phone}\n` +
      `Isimlik: ${formData.doorText}\n` +
      `Kapi No: ${formData.doorNumber}\n` +
      `Adres: ${formData.address}, ${formData.city}\n` +
      `Odeme: ${formData.paymentMethod === "kapida-nakit" ? "Kapida Nakit" : formData.paymentMethod === "kapida-kart" ? "Kapida Kart" : formData.paymentMethod === "havale" ? "Havale/EFT" : "Kredi Karti"}\n` +
      `Not: ${formData.note || "Yok"}`
    );
    window.open(`https://wa.me/${siteInfo.whatsapp}?text=${whatsappText}`, "_blank");

    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setCurrentStep(1);
    setErrors({});
    setFormData({ fullName: "", phone: "", doorText: "", doorNumber: "", address: "", city: "", paymentMethod: "kapida-nakit", note: "" });
    onClose();
  };

  if (!product) return null;

  const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);

  // Accent color
  const accent = isDark ? "#d4af37" : "#f27a1a";
  const accentBg = isDark ? "rgba(212,175,55," : "rgba(242,122,26,";

  const inputStyle = (fieldName?: string) => ({
    width: "100%", padding: "12px 14px", borderRadius: "10px",
    border: errors[fieldName || ""]
      ? "2px solid #ef4444"
      : (isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid #d1d5db"),
    fontSize: "14px", outline: "none",
    background: isDark ? "rgba(255,255,255,0.04)" : "#f9fafb",
    color: isDark ? "#f5f5f7" : "#1f2937",
    transition: "border-color 0.2s",
  });

  const labelStyle = {
    display: "block" as const, fontSize: "12px", fontWeight: "600" as const,
    color: isDark ? "#a0a0b8" : "#374151", marginBottom: "6px",
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: "fixed", inset: 0, zIndex: 100,
            display: "flex", alignItems: "center", justifyContent: "center",
            background: "rgba(0,0,0,0.6)",
            backdropFilter: "blur(8px)",
            padding: "16px",
          }}
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 30 }}
            transition={{ type: "spring", damping: 28, stiffness: 350 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              background: isDark ? "#0f0f23" : "white",
              borderRadius: "20px",
              width: "100%",
              maxWidth: "560px",
              maxHeight: "92vh",
              overflow: "auto",
              boxShadow: isDark
                ? "0 30px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(212,175,55,0.1)"
                : "0 30px 60px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)",
            }}
          >
            {submitted ? (
              /* ===== SUCCESS STATE ===== */
              <div style={{ padding: "48px 32px", textAlign: "center" }}>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 15, stiffness: 200, delay: 0.1 }}
                  style={{
                    width: "80px", height: "80px", borderRadius: "50%",
                    background: isDark ? "rgba(16,185,129,0.1)" : "#ecfdf5",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    margin: "0 auto 20px",
                    border: isDark ? "2px solid rgba(16,185,129,0.2)" : "2px solid #a7f3d0",
                  }}
                >
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#34d399" : "#059669"} strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </motion.div>

                <h3 style={{ fontSize: "22px", fontWeight: "800", color: isDark ? "#f5f5f7" : "#1f2937", marginBottom: "6px", fontFamily: "var(--font-display)" }}>
                  Siparissiniz Alindi!
                </h3>
                <p style={{ fontSize: "13px", color: isDark ? "#6b6b85" : "#6b7280", marginBottom: "20px", lineHeight: "1.6" }}>
                  Siparissiniz basariyla olusturuldu. En kisa surede hazirlayip kargoya verecegiz.
                </p>

                {/* Order Summary Card */}
                <div style={{
                  background: isDark ? "rgba(212,175,55,0.06)" : "#fffbeb",
                  border: isDark ? "1px solid rgba(212,175,55,0.15)" : "1px solid #fde68a",
                  borderRadius: "14px", padding: "16px", marginBottom: "20px", textAlign: "left",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "12px" }}>
                    <span style={{ fontSize: "11px", fontWeight: "700", color: accent, letterSpacing: "0.5px", textTransform: "uppercase" as const }}>
                      Siparis Ozeti
                    </span>
                    <span style={{ fontSize: "11px", color: isDark ? "#6b6b85" : "#9ca3af", marginLeft: "auto" }}>#{orderId}</span>
                  </div>
                  <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                    <div style={{
                      width: "56px", height: "56px", borderRadius: "10px", overflow: "hidden", flexShrink: 0,
                      border: isDark ? "1px solid rgba(212,175,55,0.15)" : "1px solid #e5e7eb",
                      position: "relative",
                    }}>
                      <Image src={product.image} alt={product.name} fill className="object-cover" sizes="56px" />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: "13px", fontWeight: "600", color: isDark ? "#f5f5f7" : "#1f2937", marginBottom: "2px" }}>{product.name}</div>
                      <div style={{ fontSize: "12px", color: isDark ? "#6b6b85" : "#6b7280" }}>
                        Isimlik: <strong style={{ color: accent }}>{formData.doorText}</strong> | No: <strong>{formData.doorNumber}</strong>
                      </div>
                    </div>
                    <div style={{ fontSize: "18px", fontWeight: "800", color: accent, flexShrink: 0 }}>{product.price} TL</div>
                  </div>
                </div>

                {/* Info Cards */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "24px" }}>
                  <div style={{
                    padding: "12px", borderRadius: "10px", textAlign: "center",
                    background: isDark ? "rgba(59,130,246,0.08)" : "#eff6ff",
                    border: isDark ? "1px solid rgba(59,130,246,0.15)" : "1px solid #bfdbfe",
                  }}>
                    <div style={{ fontSize: "18px", marginBottom: "4px" }}>&#128666;</div>
                    <div style={{ fontSize: "11px", fontWeight: "600", color: isDark ? "#60a5fa" : "#2563eb" }}>Ucretsiz Kargo</div>
                    <div style={{ fontSize: "10px", color: isDark ? "#6b6b85" : "#6b7280" }}>1-3 is gunu</div>
                  </div>
                  <div style={{
                    padding: "12px", borderRadius: "10px", textAlign: "center",
                    background: isDark ? "rgba(16,185,129,0.08)" : "#ecfdf5",
                    border: isDark ? "1px solid rgba(16,185,129,0.15)" : "1px solid #a7f3d0",
                  }}>
                    <div style={{ fontSize: "18px", marginBottom: "4px" }}>&#128179;</div>
                    <div style={{ fontSize: "11px", fontWeight: "600", color: isDark ? "#34d399" : "#059669" }}>Kapida Odeme</div>
                    <div style={{ fontSize: "10px", color: isDark ? "#6b6b85" : "#6b7280" }}>Nakit veya Kart</div>
                  </div>
                </div>

                <button
                  onClick={handleClose}
                  style={{
                    width: "100%", padding: "14px",
                    background: isDark ? "linear-gradient(135deg, #d4af37, #b8941f)" : `linear-gradient(135deg, ${accent}, #e55d0a)`,
                    color: isDark ? "#0a0a1a" : "white", fontWeight: "700", fontSize: "15px",
                    borderRadius: "12px", border: "none", cursor: "pointer",
                  }}
                >
                  Tamam
                </button>
              </div>
            ) : (
              <>
                {/* ===== HEADER ===== */}
                <div style={{
                  padding: "20px 24px 16px",
                  borderBottom: isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid #f3f4f6",
                  background: isDark ? "rgba(212,175,55,0.03)" : "linear-gradient(135deg, #fefbf3, #fff)",
                }}>
                  {/* Close Button */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                    <div style={{ display: "flex", gap: "14px", alignItems: "center", flex: 1 }}>
                      <div style={{
                        position: "relative", width: "72px", height: "72px", borderRadius: "14px",
                        overflow: "hidden", flexShrink: 0,
                        border: isDark ? "2px solid rgba(212,175,55,0.2)" : "2px solid #f3f4f6",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                      }}>
                        <Image src={product.image} alt={product.name} fill className="object-cover" sizes="72px" />
                        <div style={{
                          position: "absolute", top: "4px", left: "4px",
                          background: "#ef4444", color: "white", fontSize: "9px",
                          fontWeight: "800", padding: "2px 5px", borderRadius: "4px",
                        }}>-%{discount}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: "10px", fontWeight: "700", color: accent, letterSpacing: "0.5px", textTransform: "uppercase" as const, marginBottom: "2px" }}>SheLife Premium</div>
                        <h3 style={{ fontSize: "15px", fontWeight: "700", color: isDark ? "#f5f5f7" : "#1f2937", lineHeight: "1.3", marginBottom: "6px" }}>
                          {product.name}
                        </h3>
                        <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
                          <span style={{ fontSize: "24px", fontWeight: "800", color: accent }}>{product.price} TL</span>
                          <span style={{ fontSize: "13px", color: isDark ? "#6b6b85" : "#9ca3af", textDecoration: "line-through" }}>{product.oldPrice} TL</span>
                        </div>
                      </div>
                    </div>
                    <button onClick={handleClose} style={{
                      width: "36px", height: "36px", borderRadius: "50%",
                      border: isDark ? "1px solid rgba(255,255,255,0.08)" : "1px solid #e5e7eb",
                      background: isDark ? "rgba(255,255,255,0.04)" : "#f9fafb",
                      cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0,
                    }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={isDark ? "#a0a0b8" : "#6b7280"} strokeWidth="2.5" strokeLinecap="round">
                        <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>

                  {/* Step Indicator */}
                  <div style={{ display: "flex", alignItems: "center", gap: "0" }}>
                    {steps.map((step, i) => (
                      <div key={step.id} style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : "none" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          <div style={{
                            width: "28px", height: "28px", borderRadius: "50%",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: "12px", fontWeight: "700",
                            background: currentStep >= step.id ? accent : (isDark ? "rgba(255,255,255,0.06)" : "#e5e7eb"),
                            color: currentStep >= step.id ? (isDark ? "#0a0a1a" : "white") : (isDark ? "#6b6b85" : "#9ca3af"),
                            transition: "all 0.3s",
                          }}>
                            {currentStep > step.id ? (
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                            ) : step.id}
                          </div>
                          <span style={{
                            fontSize: "11px", fontWeight: currentStep === step.id ? "700" : "500",
                            color: currentStep >= step.id ? (isDark ? "#f5f5f7" : "#1f2937") : (isDark ? "#6b6b85" : "#9ca3af"),
                            display: currentStep === step.id ? "block" : "none",
                          }}>
                            {step.title}
                          </span>
                        </div>
                        {i < steps.length - 1 && (
                          <div style={{
                            flex: 1, height: "2px", margin: "0 8px",
                            background: currentStep > step.id ? accent : (isDark ? "rgba(255,255,255,0.06)" : "#e5e7eb"),
                            borderRadius: "1px", transition: "all 0.3s",
                          }} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* ===== STEP CONTENT ===== */}
                <div style={{ padding: "20px 24px" }}>
                  <AnimatePresence mode="wait">
                    {currentStep === 1 && (
                      <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                          <div style={{
                            width: "32px", height: "32px", borderRadius: "10px",
                            background: `${accentBg}0.1)`, display: "flex", alignItems: "center", justifyContent: "center",
                          }}>
                            <span style={{ fontSize: "16px" }}>&#9998;</span>
                          </div>
                          <div>
                            <h4 style={{ fontSize: "15px", fontWeight: "700", color: isDark ? "#f5f5f7" : "#1f2937" }}>Kisiye Ozel Bilgiler</h4>
                            <p style={{ fontSize: "11px", color: isDark ? "#6b6b85" : "#6b7280" }}>Isimliginizde yer alacak bilgileri girin</p>
                          </div>
                        </div>

                        <div style={{
                          background: isDark ? "rgba(212,175,55,0.05)" : "#fffbeb",
                          border: isDark ? "1px solid rgba(212,175,55,0.12)" : "1px solid #fde68a",
                          borderRadius: "10px", padding: "10px 14px", marginBottom: "16px",
                          fontSize: "11px", color: isDark ? "#d4af37" : "#92400e", fontWeight: "500", lineHeight: "1.5",
                        }}>
                          Bu urun kisiye ozel uretildigi icin asagidaki alanlarin doldurulmasi <strong>zorunludur</strong>. Uretim sonrasi degisiklik yapilamaz.
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                          <div>
                            <label style={labelStyle}>Yazilacak Soyisim / Aile Adi *</label>
                            <input
                              name="doorText" type="text" value={formData.doorText}
                              onChange={handleChange} placeholder="Orn: YILMAZ AILESI"
                              style={inputStyle("doorText")}
                            />
                            {errors.doorText && <span style={{ fontSize: "11px", color: "#ef4444", marginTop: "4px", display: "block" }}>{errors.doorText}</span>}
                          </div>
                          <div>
                            <label style={labelStyle}>Kapi Numarasi *</label>
                            <input
                              name="doorNumber" type="text" value={formData.doorNumber}
                              onChange={handleChange} placeholder="Orn: 12"
                              style={inputStyle("doorNumber")}
                            />
                            {errors.doorNumber && <span style={{ fontSize: "11px", color: "#ef4444", marginTop: "4px", display: "block" }}>{errors.doorNumber}</span>}
                          </div>
                          <div>
                            <label style={labelStyle}>Siparis Notu (istege bagli)</label>
                            <input
                              name="note" type="text" value={formData.note}
                              onChange={handleChange} placeholder="Ozel istekleriniz varsa yaziniz..."
                              style={inputStyle()}
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {currentStep === 2 && (
                      <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
                          <div style={{
                            width: "32px", height: "32px", borderRadius: "10px",
                            background: `${accentBg}0.1)`, display: "flex", alignItems: "center", justifyContent: "center",
                          }}>
                            <span style={{ fontSize: "16px" }}>&#128100;</span>
                          </div>
                          <div>
                            <h4 style={{ fontSize: "15px", fontWeight: "700", color: isDark ? "#f5f5f7" : "#1f2937" }}>Teslimat Bilgileri</h4>
                            <p style={{ fontSize: "11px", color: isDark ? "#6b6b85" : "#6b7280" }}>Siparissinizin ulasacagi bilgileri girin</p>
                          </div>
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                            <div>
                              <label style={labelStyle}>Ad Soyad *</label>
                              <input name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Adiniz Soyadiniz" style={inputStyle("fullName")} />
                              {errors.fullName && <span style={{ fontSize: "11px", color: "#ef4444", marginTop: "4px", display: "block" }}>{errors.fullName}</span>}
                            </div>
                            <div>
                              <label style={labelStyle}>Telefon *</label>
                              <input name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="05XX XXX XX XX" style={inputStyle("phone")} />
                              {errors.phone && <span style={{ fontSize: "11px", color: "#ef4444", marginTop: "4px", display: "block" }}>{errors.phone}</span>}
                            </div>
                          </div>

                          <div>
                            <label style={labelStyle}>Sehir *</label>
                            <input name="city" value={formData.city} onChange={handleChange} placeholder="Istanbul" style={inputStyle("city")} />
                            {errors.city && <span style={{ fontSize: "11px", color: "#ef4444", marginTop: "4px", display: "block" }}>{errors.city}</span>}
                          </div>

                          <div>
                            <label style={labelStyle}>Teslimat Adresi *</label>
                            <textarea
                              name="address" value={formData.address} onChange={handleChange}
                              placeholder="Mahalle, sokak, bina no, daire no..."
                              rows={2}
                              style={{ ...inputStyle("address"), resize: "vertical" as const }}
                            />
                            {errors.address && <span style={{ fontSize: "11px", color: "#ef4444", marginTop: "4px", display: "block" }}>{errors.address}</span>}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {currentStep === 3 && (
                      <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
                          <div style={{
                            width: "32px", height: "32px", borderRadius: "10px",
                            background: `${accentBg}0.1)`, display: "flex", alignItems: "center", justifyContent: "center",
                          }}>
                            <span style={{ fontSize: "16px" }}>&#128179;</span>
                          </div>
                          <div>
                            <h4 style={{ fontSize: "15px", fontWeight: "700", color: isDark ? "#f5f5f7" : "#1f2937" }}>Odeme ve Onay</h4>
                            <p style={{ fontSize: "11px", color: isDark ? "#6b6b85" : "#6b7280" }}>Odeme yontinizi secin ve siparisi onaylayin</p>
                          </div>
                        </div>

                        {/* Payment Method */}
                        <div style={{ marginBottom: "16px" }}>
                          <label style={{ ...labelStyle, marginBottom: "10px" }}>Odeme Yontemi</label>
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                            {[
                              { value: "kapida-nakit", label: "Kapida Nakit", icon: "&#128181;", desc: "Teslimatta nakit odeme" },
                              { value: "kapida-kart", label: "Kapida Kart", icon: "&#128179;", desc: "Teslimatta kartla odeme" },
                              { value: "havale", label: "Havale / EFT", icon: "&#127974;", desc: "Banka havalesi" },
                              { value: "kredi-karti", label: "Kredi Karti", icon: "&#128179;", desc: "Online kart ile odeme" },
                            ].map((pm) => {
                              const sel = formData.paymentMethod === pm.value;
                              return (
                                <button
                                  key={pm.value} type="button"
                                  onClick={() => setFormData({ ...formData, paymentMethod: pm.value })}
                                  style={{
                                    display: "flex", alignItems: "center", gap: "10px",
                                    padding: "12px 14px", borderRadius: "12px", cursor: "pointer",
                                    textAlign: "left" as const,
                                    border: sel ? `2px solid ${accent}` : (isDark ? "1px solid rgba(255,255,255,0.08)" : "1px solid #e5e7eb"),
                                    background: sel ? `${accentBg}0.06)` : (isDark ? "rgba(255,255,255,0.02)" : "#fafafa"),
                                    transition: "all 0.2s",
                                  }}
                                >
                                  <span style={{ fontSize: "22px", flexShrink: 0 }} dangerouslySetInnerHTML={{ __html: pm.icon }} />
                                  <div>
                                    <div style={{ fontSize: "12px", fontWeight: "700", color: sel ? accent : (isDark ? "#f5f5f7" : "#1f2937") }}>{pm.label}</div>
                                    <div style={{ fontSize: "10px", color: isDark ? "#6b6b85" : "#9ca3af" }}>{pm.desc}</div>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Order Summary */}
                        <div style={{
                          background: isDark ? "rgba(255,255,255,0.03)" : "#f9fafb",
                          border: isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid #e5e7eb",
                          borderRadius: "14px", padding: "16px", marginBottom: "4px",
                        }}>
                          <div style={{ fontSize: "11px", fontWeight: "700", color: isDark ? "#6b6b85" : "#6b7280", textTransform: "uppercase" as const, letterSpacing: "0.5px", marginBottom: "12px" }}>
                            Siparis Ozeti
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "13px" }}>
                            <div style={{ display: "flex", justifyContent: "space-between" }}>
                              <span style={{ color: isDark ? "#a0a0b8" : "#6b7280" }}>Urun</span>
                              <span style={{ color: isDark ? "#f5f5f7" : "#1f2937", fontWeight: "600" }}>{product.price} TL</span>
                            </div>
                            <div style={{ display: "flex", justifyContent: "space-between" }}>
                              <span style={{ color: isDark ? "#a0a0b8" : "#6b7280" }}>Kargo</span>
                              <span style={{ color: isDark ? "#34d399" : "#059669", fontWeight: "600" }}>Ucretsiz</span>
                            </div>
                            <div style={{ display: "flex", justifyContent: "space-between" }}>
                              <span style={{ color: isDark ? "#a0a0b8" : "#6b7280" }}>Isimlik</span>
                              <span style={{ color: accent, fontWeight: "600" }}>{formData.doorText} | No: {formData.doorNumber}</span>
                            </div>
                            <div style={{ height: "1px", background: isDark ? "rgba(255,255,255,0.06)" : "#e5e7eb", margin: "4px 0" }} />
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                              <span style={{ fontSize: "14px", fontWeight: "700", color: isDark ? "#f5f5f7" : "#1f2937" }}>Toplam</span>
                              <span style={{ fontSize: "22px", fontWeight: "800", color: accent }}>{product.price} TL</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* ===== FOOTER BUTTONS ===== */}
                <div style={{
                  padding: "16px 24px 20px",
                  borderTop: isDark ? "1px solid rgba(255,255,255,0.06)" : "1px solid #f3f4f6",
                  background: isDark ? "rgba(0,0,0,0.2)" : "#fafafa",
                  borderRadius: "0 0 20px 20px",
                }}>
                  <div style={{ display: "flex", gap: "10px" }}>
                    {currentStep > 1 && (
                      <button onClick={prevStep} style={{
                        padding: "14px 20px", borderRadius: "12px",
                        border: isDark ? "1px solid rgba(255,255,255,0.1)" : "1px solid #d1d5db",
                        background: isDark ? "rgba(255,255,255,0.04)" : "white",
                        color: isDark ? "#a0a0b8" : "#4b5563",
                        fontSize: "14px", fontWeight: "600", cursor: "pointer",
                      }}>
                        Geri
                      </button>
                    )}
                    <button
                      onClick={currentStep === 3 ? handleSubmit : nextStep}
                      style={{
                        flex: 1, padding: "14px", borderRadius: "12px",
                        background: currentStep === 3
                          ? (isDark ? "linear-gradient(135deg, #d4af37, #b8941f)" : `linear-gradient(135deg, ${accent}, #e55d0a)`)
                          : (isDark ? "linear-gradient(135deg, #d4af37, #b8941f)" : `linear-gradient(135deg, ${accent}, #e55d0a)`),
                        color: isDark ? "#0a0a1a" : "white",
                        fontSize: "15px", fontWeight: "700",
                        border: "none", cursor: "pointer",
                        display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                        boxShadow: `0 4px 14px ${accentBg}0.3)`,
                      }}
                    >
                      {currentStep === 3 ? (
                        <>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                          Siparisi Onayla
                        </>
                      ) : (
                        <>
                          Devam Et
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            <polyline points="9 18 15 12 9 6" />
                          </svg>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Trust badges */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", marginTop: "12px" }}>
                    {[
                      { icon: "&#128274;", text: "256-Bit SSL" },
                      { icon: "&#128666;", text: "Ucretsiz Kargo" },
                      { icon: "&#128179;", text: "Kapida Odeme" },
                    ].map((b) => (
                      <div key={b.text} style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "10px", color: isDark ? "#6b6b85" : "#9ca3af" }}>
                        <span dangerouslySetInnerHTML={{ __html: b.icon }} />
                        <span>{b.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
