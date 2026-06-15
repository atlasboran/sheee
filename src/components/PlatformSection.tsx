"use client";

import { motion } from "framer-motion";
import { platforms } from "@/lib/data/products";
import Container from "@/components/Container";

export default function PlatformSection() {
  return (
    <section className="py-12 sm:py-16 bg-gradient-to-b from-white to-gray-50">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8 sm:mb-10"
        >
          <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            Güvenilir Satıcı
          </span>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Tüm Popüler Pazaryerlerinde{" "}
            <span className="text-[#c9a84c]">Satıştayız</span>
          </h2>
          <p className="text-sm sm:text-base text-gray-500 mx-auto w-full max-w-2xl">
            Dilerseniz bu platformlardan da sipariş verebilirsiniz.
          </p>
        </motion.div>

        {/* Platform Logos */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
          {platforms.map((platform, i) => (
            <motion.a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-center justify-center gap-2 bg-white rounded-2xl p-5 sm:p-6 border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all group"
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: platform.color }}
              />
              <span className="text-base sm:text-lg font-bold text-gray-700 group-hover:text-gray-900 transition-colors">
                {platform.name}
              </span>
            </motion.a>
          ))}
        </div>

        {/* Advantage Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="relative bg-gradient-to-r from-[#1a1a2e] to-[#16213e] rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('/images/product-hero.png')] bg-cover bg-center opacity-5" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-[#c9a84c]/20 text-[#e8d48b] text-xs font-semibold px-4 py-2 rounded-full mb-4">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              Web Sitesine Özel Avantaj
            </div>
            <p className="text-white text-base sm:text-lg font-medium max-w-xl mx-auto leading-relaxed mb-5">
              Pazaryerlerinde aynı ürünü bulabilirsiniz. Ancak web sitemize özel
              fiyatlarla{" "}
              <span className="text-[#c9a84c] font-bold">
                %30&apos;a varan indirim
              </span>{" "}
              fırsatını burada yakalayabilirsiniz.
            </p>
            <a
              href="#siparis"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#c9a84c] to-[#8b6914] text-white font-bold text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl hover:shadow-xl hover:shadow-[#c9a84c]/20 transition-all hover:-translate-y-0.5"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              İndirimli Fiyattan Al
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
