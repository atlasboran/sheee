"use client";

import React from "react";
import { motion } from "framer-motion";
import { mainProduct } from "@/lib/data/products";
import Container from "@/components/Container";

const featureIcons: Record<string, React.ReactNode> = {
  "Kişiye özel isim yazımı": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>
  ),
  "Dekoratif bitki detaylı özel tasarım": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22c-4-3-8-6-8-11a8 8 0 0 1 16 0c0 5-4 8-8 11z" /><circle cx="12" cy="11" r="3" /></svg>
  ),
  "Ahşap görünümlü şık yüzey": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></svg>
  ),
  "3D kabartmalı premium yazı görünümü": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
  ),
  "Apartman ve villa kapılarıyla uyumlu": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
  ),
  "Hediye için uygun": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="20 12 20 22 4 22 4 12" /><rect x="2" y="7" width="20" height="5" /><line x1="12" y1="22" x2="12" y2="7" /><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" /><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" /></svg>
  ),
  "Dayanıklı ve estetik yapı": (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
  ),
};

export default function FeaturesSection() {
  return (
    <section id="ozellikler" className="py-12 sm:py-16 lg:py-20 bg-white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
            Premium Kalite
          </span>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Ürün <span className="text-[#c9a84c]">Özellikleri</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-500 max-w-xl mx-auto">
            Her detayı özenle tasarlanmış, premium kalitede kapı isimliği.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {mainProduct.features.map((feature, i) => (
            <motion.div
              key={feature}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group bg-gradient-to-br from-gray-50 to-white p-5 sm:p-6 rounded-2xl border border-gray-100 hover:border-[#c9a84c]/30 hover:shadow-lg hover:shadow-[#c9a84c]/5 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#c9a84c]/15 to-[#c9a84c]/5 flex items-center justify-center text-[#c9a84c] mb-4 group-hover:scale-110 transition-transform">
                {featureIcons[feature] || (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="20 6 9 17 4 12" /></svg>
                )}
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-1.5">
                {feature}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {getFeatureDescription(feature)}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function getFeatureDescription(feature: string): string {
  const descriptions: Record<string, string> = {
    "Kişiye özel isim yazımı":
      "Ailenizin soyadı veya istediğiniz herhangi bir metin ile kişiselleştirilmiş tasarım.",
    "Dekoratif bitki detaylı özel tasarım":
      "Doğal yeşillik hissi veren dekoratif bitki alanı ile canlı ve şık görünüm.",
    "Ahşap görünümlü şık yüzey":
      "Premium kalite ahşap kompozit malzeme ile doğal ve sıcak bir görünüm.",
    "3D kabartmalı premium yazı görünümü":
      "Altın yaldız efektli 3D kabartma yazı ile lüks ve zarif bir dokunuş.",
    "Apartman ve villa kapılarıyla uyumlu":
      "Her türlü kapıya kolayca monte edilebilen universal tasarım.",
    "Hediye için uygun":
      "Özel hediye paketleme seçeneği ile sevdiklerinize anlamlı bir sürpriz.",
    "Dayanıklı ve estetik yapı":
      "Suya ve neme dayanıklı malzeme ile uzun ömürlü kullanım garantisi.",
  };
  return descriptions[feature] || "";
}
