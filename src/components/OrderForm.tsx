"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Container from "@/components/Container";

type PaymentMethod = "kapida-nakit" | "kapida-kart" | "havale" | "kredi-karti";

export default function OrderForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    doorName: "",
    doorNumber: "",
    address: "",
    city: "",
    paymentMethod: "kapida-nakit" as PaymentMethod,
    note: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to an API
    const whatsappText = `Merhaba, sipariş vermek istiyorum!%0A%0A📛 Ad Soyad: ${formData.fullName}%0A📱 Telefon: ${formData.phone}%0A🏷️ İsimlikte Yazılacak: ${formData.doorName}%0A🔢 Kapı No: ${formData.doorNumber}%0A📍 Adres: ${formData.address}, ${formData.city}%0A💳 Ödeme: ${getPaymentLabel(formData.paymentMethod)}%0A📝 Not: ${formData.note || "Yok"}`;
    window.open(`https://wa.me/905445664269?text=${whatsappText}`, "_blank");
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const paymentMethods: { value: PaymentMethod; label: string; icon: string }[] = [
    { value: "kapida-nakit", label: "Kapıda Nakit", icon: "💵" },
    { value: "kapida-kart", label: "Kapıda Kart", icon: "💳" },
    { value: "havale", label: "Havale / EFT", icon: "🏦" },
    { value: "kredi-karti", label: "Kredi Kartı", icon: "💳" },
  ];

  if (submitted) {
    return (
      <section id="siparis" className="py-12 sm:py-16 lg:py-20 bg-white">
        <Container size="sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center bg-green-50 rounded-3xl p-8 sm:p-12 border border-green-200"
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2"><polyline points="20 6 9 17 4 12" /></svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3" style={{ fontFamily: "var(--font-display)" }}>
              Siparişiniz Alındı!
            </h3>
            <p className="text-gray-600 mb-6">
              WhatsApp üzerinden siparişiniz iletildi. En kısa sürede sizinle iletişime geçeceğiz.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="text-sm text-[#c9a84c] font-semibold hover:underline"
            >
              Yeni Sipariş Ver
            </button>
          </motion.div>
        </Container>
      </section>
    );
  }

  return (
    <section id="siparis" className="py-12 sm:py-16 lg:py-20 bg-white">
      <Container size="md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-1.5 bg-orange-50 text-orange-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></svg>
            Sipariş Formu
          </span>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Hemen <span className="text-[#c9a84c]">Sipariş Verin</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-500 max-w-lg mx-auto">
            Formu doldurun, siparişinizi WhatsApp üzerinden onaylayalım.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-gradient-to-br from-gray-50 to-white rounded-3xl border border-gray-200 p-6 sm:p-8 lg:p-10 shadow-xl shadow-black/5"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Row 1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 mb-2">
                  Ad Soyad *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Adınız Soyadınız"
                  className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-[#c9a84c]/30 focus:border-[#c9a84c] transition-all outline-none"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                  Telefon *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="05XX XXX XX XX"
                  className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-[#c9a84c]/30 focus:border-[#c9a84c] transition-all outline-none"
                />
              </div>
            </div>

            {/* Row 2 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="doorName" className="block text-sm font-semibold text-gray-700 mb-2">
                  İsimlikte Yazılacak İsim *
                </label>
                <input
                  id="doorName"
                  name="doorName"
                  type="text"
                  required
                  value={formData.doorName}
                  onChange={handleChange}
                  placeholder="Örn: YILMAZ AİLESİ"
                  className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-[#c9a84c]/30 focus:border-[#c9a84c] transition-all outline-none"
                />
              </div>
              <div>
                <label htmlFor="doorNumber" className="block text-sm font-semibold text-gray-700 mb-2">
                  Kapı Numarası
                </label>
                <input
                  id="doorNumber"
                  name="doorNumber"
                  type="text"
                  value={formData.doorNumber}
                  onChange={handleChange}
                  placeholder="Örn: Daire 5"
                  className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-[#c9a84c]/30 focus:border-[#c9a84c] transition-all outline-none"
                />
              </div>
            </div>

            {/* City */}
            <div>
              <label htmlFor="city" className="block text-sm font-semibold text-gray-700 mb-2">
                Şehir *
              </label>
              <input
                id="city"
                name="city"
                type="text"
                required
                value={formData.city}
                onChange={handleChange}
                placeholder="Şehir"
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-[#c9a84c]/30 focus:border-[#c9a84c] transition-all outline-none"
              />
            </div>

            {/* Address */}
            <div>
              <label htmlFor="address" className="block text-sm font-semibold text-gray-700 mb-2">
                Teslimat Adresi *
              </label>
              <textarea
                id="address"
                name="address"
                required
                rows={3}
                value={formData.address}
                onChange={handleChange}
                placeholder="Mahalle, sokak, bina no, daire no..."
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-[#c9a84c]/30 focus:border-[#c9a84c] transition-all outline-none resize-none"
              />
            </div>

            {/* Payment Method */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Ödeme Yöntemi *
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {paymentMethods.map((pm) => (
                  <button
                    key={pm.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, paymentMethod: pm.value })}
                    className={`flex flex-col items-center gap-1.5 p-3.5 rounded-xl border-2 transition-all text-center active:scale-95 ${
                      formData.paymentMethod === pm.value
                        ? "border-[#c9a84c] bg-[#c9a84c]/5 shadow-md shadow-[#c9a84c]/10"
                        : "border-gray-200 hover:border-gray-300 bg-white"
                    }`}
                  >
                    <span className="text-xl">{pm.icon}</span>
                    <span className="text-xs font-semibold text-gray-700">{pm.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Note */}
            <div>
              <label htmlFor="note" className="block text-sm font-semibold text-gray-700 mb-2">
                Sipariş Notu
              </label>
              <input
                id="note"
                name="note"
                type="text"
                value={formData.note}
                onChange={handleChange}
                placeholder="Varsa eklemek istediğiniz not (isteğe bağlı)"
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-[#c9a84c]/30 focus:border-[#c9a84c] transition-all outline-none"
              />
            </div>

            {/* Submit */}
            <div className="pt-2 space-y-3">
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#f27a1a] to-[#e55d0a] text-white font-bold text-base py-4 px-6 rounded-2xl hover:shadow-xl hover:shadow-orange-200 transition-all hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                WhatsApp ile Siparişi Gönder
              </button>

              <div className="flex items-center justify-center gap-3 text-xs text-gray-400">
                <span className="flex items-center gap-1">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                  Bilgileriniz güvende
                </span>
                <span>•</span>
                <span>Ücretsiz kargo</span>
                <span>•</span>
                <span>Kapıda ödeme</span>
              </div>
            </div>
          </form>
        </motion.div>
      </Container>
    </section>
  );
}

function getPaymentLabel(method: PaymentMethod): string {
  const labels: Record<PaymentMethod, string> = {
    "kapida-nakit": "Kapıda Nakit",
    "kapida-kart": "Kapıda Kredi Kartı",
    havale: "Havale / EFT",
    "kredi-karti": "Kredi Kartı",
  };
  return labels[method];
}
