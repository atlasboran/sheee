"use client";

import React from "react";
import { motion } from "framer-motion";
import Container from "@/components/Container";

const whyUsItems = [
  { title: "Müşteri Memnuniyeti", description: "Binlerce mutlu müşterimizle gurur duyuyoruz.", icon: "heart" },
  { title: "Güvenli Alışveriş", description: "256-bit SSL ve İyzico altyapısı ile güvendesiniz.", icon: "lock" },
  { title: "Hızlı Teslimat", description: "Siparişleriniz aynı gün kargoya verilir.", icon: "clock" },
  { title: "Özenli Paketleme", description: "Ürünleriniz zarar görmeyecek şekilde paketlenir.", icon: "package" },
  { title: "Geniş Ürün Yelpazesi", description: "Yüzlerce çeşit ürünle her zevke hitap ediyoruz.", icon: "store" },
  { title: "En İyi Fiyat Garantisi", description: "Kaliteyi en uygun fiyata sunuyoruz.", icon: "tag" }
];

const icons: Record<string, React.ReactNode> = {
  package: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>,
  clock: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>,
  heart: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>,
  lock: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>,
  store: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>,
  tag: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></svg>,
  user: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>,
};

export default function WhyUsSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white to-[#fdf8f0]">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
            Neden Biz?
          </span>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Neden <span className="text-[#c9a84c]">Bizi Tercih Etmelisiniz?</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {whyUsItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex items-start gap-4 bg-white p-5 sm:p-6 rounded-2xl border border-gray-100 hover:border-[#c9a84c]/20 hover:shadow-lg hover:shadow-[#c9a84c]/5 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#c9a84c]/15 to-[#c9a84c]/5 flex items-center justify-center text-[#c9a84c] flex-shrink-0 group-hover:scale-110 transition-transform">
                {icons[item.icon]}
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-900 mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
