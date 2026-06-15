import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  getSEOPageBySlug,
  getRelatedPages,
  getAllSEOSlugs,
} from "@/lib/data/seo-pages";
import { mainProduct } from "@/lib/data/products";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyElements from "@/components/StickyElements";
import Container from "@/components/Container";

// Generate all SEO pages at build time
export function generateStaticParams() {
  return getAllSEOSlugs().map((slug) => ({ slug }));
}

// Dynamic metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getSEOPageBySlug(slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.metaDescription,
    keywords: page.keywords,
    openGraph: {
      title: page.title,
      description: page.metaDescription,
      type: "website",
      locale: "tr_TR",
      images: [
        {
          url: "/images/product-hero.png",
          width: 1200,
          height: 630,
          alt: page.h1,
        },
      ],
    },
  };
}

export default async function SEOPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getSEOPageBySlug(slug);
  if (!page) notFound();

  const relatedPages = getRelatedPages(slug);
  const product = mainProduct;
  const discount = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100
  );

  const galleryImages = [
    "/images/product-hero.png",
    "/images/product-detail-1.png",
    "/images/product-detail-2.png",
    "/images/product-detail-3.png",
  ];

  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="w-full bg-gradient-to-b from-[#fdf8f0] to-white py-10 sm:py-16 lg:py-20">
          <Container>
            {/* Breadcrumb */}
            <nav className="mb-6 text-sm text-gray-500">
              <ol className="flex items-center gap-1.5 flex-wrap">
                <li>
                  <Link href="/" className="hover:text-[#c9a84c] transition-colors">
                    Ana Sayfa
                  </Link>
                </li>
                <li>/</li>
                <li className="text-gray-400">{page.category}</li>
                <li>/</li>
                <li className="text-gray-900 font-medium">{page.h1}</li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
              {/* Images */}
              <div className="space-y-3">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 shadow-xl">
                  <div className="absolute top-4 left-4 z-10 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                    %{discount} İNDİRİM
                  </div>
                  <Image
                    src={galleryImages[0]}
                    alt={page.h1}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {galleryImages.slice(1).map((img, i) => (
                    <div
                      key={i}
                      className="relative aspect-square rounded-xl overflow-hidden bg-gray-100"
                    >
                      <Image
                        src={img}
                        alt={`${page.h1} detay ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 33vw, 16vw"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div>
                <span className="inline-flex items-center gap-1.5 bg-[#c9a84c]/10 text-[#8b6914] text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                  {page.category}
                </span>

                <h1
                  className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {page.h1}
                </h1>

                <p className="text-base text-gray-600 leading-relaxed mb-6">
                  {page.heroText}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#FBBF24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">{product.reviewCount} değerlendirme</span>
                </div>

                {/* Price */}
                <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl p-5 mb-6 border border-orange-100">
                  <div className="flex items-end gap-3">
                    <span className="text-sm text-gray-500 line-through">
                      {product.oldPrice} TL
                    </span>
                    <span className="text-4xl font-black text-[#f27a1a]">
                      {product.price}
                    </span>
                    <span className="text-xl font-bold text-[#f27a1a]">TL</span>
                  </div>
                  <p className="text-xs text-green-700 font-medium mt-2">
                    ✓ Siteye özel fiyat — Pazaryerlerinden %{discount} daha uygun
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-2.5 mb-6">
                  {product.features.slice(0, 5).map((f) => (
                    <div key={f} className="flex items-center gap-2.5 text-sm text-gray-700">
                      <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                      </div>
                      {f}
                    </div>
                  ))}
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.badge && (
                    <span className="bg-green-50 text-green-700 text-xs font-medium px-3 py-1.5 rounded-full border border-green-200">
                      ✓ {product.badge}
                    </span>
                  )}
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/#siparis"
                    className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-[#f27a1a] to-[#e55d0a] text-white font-bold py-4 px-6 rounded-2xl hover:shadow-xl transition-all active:scale-95"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" /></svg>
                    Hemen Sipariş Ver
                  </Link>
                  <a
                    href="https://wa.me/905416362571"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-4 px-6 rounded-2xl hover:bg-[#20bd5a] transition-all active:scale-95"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                    WhatsApp Sipariş
                  </a>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* SEO Content */}
        <section className="w-full py-12 sm:py-16 bg-white">
          <Container size="sm">
            <article className="prose prose-gray max-w-none">
              <h2 className="text-2xl font-bold text-gray-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>
                {page.h1} Hakkında
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                {page.heroText} SheLife olarak, premium kalitede kişiye özel ahşap kapı isimliklerimiz ile evinizin girişine değer katıyoruz.
                3D kabartmalı altın yaldız yazı teknolojimiz ile üretilen her isimlik, benzersiz bir şıklık sunar.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Trendyol, Hepsiburada, N11 ve Amazon gibi popüler pazaryerlerinde de satışta olan ürünlerimizi,
                web sitemizden %{discount}&apos;a varan indirimle satın alabilirsiniz.
                Aynı gün kargo, kapıda ödeme ve güvenli ödeme seçeneklerimiz mevcuttur.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3" style={{ fontFamily: "var(--font-display)" }}>
                Neden {page.h1} İçin SheLife?
              </h3>
              <ul className="space-y-2 mb-6">
                {product.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-gray-600">
                    <span className="text-[#c9a84c]">✓</span> {f}
                  </li>
                ))}
              </ul>
            </article>
          </Container>
        </section>

        {/* Related Pages */}
        {relatedPages.length > 0 && (
          <section className="w-full py-12 sm:py-16 bg-gray-50">
            <Container>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center" style={{ fontFamily: "var(--font-display)" }}>
                İlgili <span className="text-[#c9a84c]">Ürünler</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {relatedPages.map((rp) => (
                  <Link
                    key={rp.slug}
                    href={`/${rp.slug}`}
                    className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-[#c9a84c]/30 hover:shadow-lg transition-all group"
                  >
                    <div className="relative aspect-video bg-gray-100">
                      <Image
                        src="/images/product-hero.png"
                        alt={rp.h1}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                    <div className="p-5">
                      <span className="text-xs text-[#c9a84c] font-semibold">{rp.category}</span>
                      <h3 className="text-base font-bold text-gray-900 mt-1 mb-2">{rp.h1}</h3>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-400 line-through">{product.oldPrice} TL</span>
                        <span className="text-lg font-bold text-[#f27a1a]">{product.price} TL</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </Container>
          </section>
        )}
      </main>
      <Footer />
      <StickyElements />
    </>
  );
}
