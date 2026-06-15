"use client";

import { motion } from "framer-motion";
import { platforms, mainProduct } from "@/lib/data/products";
import Container from "@/components/Container";

export default function OrderChannels() {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="inline-flex items-center gap-1.5 bg-orange-50 text-orange-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></svg>
            Sipariş Kanalları
          </span>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Nasıl <span className="text-[#c9a84c]">Sipariş Verebilirsiniz?</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Website - Featured */}
          <motion.a
            href="#siparis"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="relative sm:col-span-2 lg:col-span-1 bg-gradient-to-br from-[#f27a1a] to-[#e55d0a] rounded-2xl p-6 sm:p-7 text-white overflow-hidden group hover:shadow-xl hover:shadow-orange-200 transition-all"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-8 translate-x-8" />
            <div className="absolute top-2 right-2 bg-white text-[#f27a1a] text-[10px] font-bold px-2.5 py-1 rounded-full">
              EN AVANTAJLI
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
              </div>
              <h3 className="text-lg font-bold mb-1">Web Sitesinden Al</h3>
              <p className="text-white/80 text-sm mb-4">
                Siteye özel indirimli fiyat: <span className="font-bold text-white">{mainProduct.price} TL</span>
              </p>
              <span className="inline-flex items-center gap-1.5 bg-white text-[#f27a1a] font-bold text-sm px-5 py-2.5 rounded-xl group-hover:shadow-md transition-all">
                Hemen Sipariş Ver
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
              </span>
            </div>
          </motion.a>

          {/* WhatsApp */}
          <motion.a
            href="https://wa.me/905416362571?text=Merhaba%2C%20kap%C4%B1%20isimli%C4%9Fi%20sipari%C5%9F%20vermek%20istiyorum."
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-2xl p-6 sm:p-7 text-white group hover:shadow-xl hover:shadow-green-200 transition-all"
          >
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
            </div>
            <h3 className="text-lg font-bold mb-1">WhatsApp ile Sipariş</h3>
            <p className="text-white/80 text-sm">Hızlı ve kolay sipariş</p>
          </motion.a>

          {/* Marketplaces */}
          {platforms.map((platform, i) => (
            <motion.a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
              className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all group flex items-center gap-4"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${platform.color}15` }}
              >
                <span className="text-lg font-bold" style={{ color: platform.color }}>
                  {platform.name[0]}
                </span>
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-gray-900">
                  {platform.name}
                </h3>
                <p className="text-xs text-gray-500">
                  {platform.name}&apos;dan satın al
                </p>
              </div>
              <svg className="w-5 h-5 text-gray-400 ml-auto flex-shrink-0 group-hover:text-gray-600 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6" /></svg>
            </motion.a>
          ))}
        </div>
      </Container>
    </section>
  );
}
