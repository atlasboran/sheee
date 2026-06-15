import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "@/lib/data/products";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyElements from "@/components/StickyElements";
import ProductDetailClient from "@/components/ProductDetailClient";

const SITE_URL = "https://shelife.site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};

  const title = `${product.name} - Kisiye Ozel | SheLife`;
  const description = `${product.description}. Kisiye ozel uretim, ayni gun kargo, kapida odeme. Sadece ${product.price} TL. ✓ ${product.reviewCount} degerlendirme ✓ ${product.rating}/5 puan`;

  return {
    title,
    description,
    keywords: [
      product.name,
      "kisiye ozel kapi isimligi",
      "ahsap kapi susu",
      "kapi isimligi",
      ...product.features,
    ],
    openGraph: {
      title: product.name,
      description,
      images: [{ url: product.image, width: 800, height: 800, alt: product.name }],
      type: "website",
      locale: "tr_TR",
      siteName: "SheLife",
      url: `${SITE_URL}/urun/${product.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description,
      images: [product.image],
    },
    alternates: {
      canonical: `${SITE_URL}/urun/${product.slug}`,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const relatedProducts = products.filter((p) => p.id !== product.id).slice(0, 6);

  // Product Schema.org JSON-LD
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: `${SITE_URL}${product.image}`,
    sku: `SHL-${product.id.toString().padStart(3, "0")}`,
    mpn: `SHL-${product.id.toString().padStart(3, "0")}`,
    brand: { "@type": "Brand", name: "SheLife" },
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/urun/${product.slug}`,
      priceCurrency: "TRY",
      price: product.price,
      priceValidUntil: "2027-12-31",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: "SheLife" },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: { "@type": "MonetaryAmount", value: "0", currency: "TRY" },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: { "@type": "QuantitativeValue", minValue: "0", maxValue: "1", unitCode: "DAY" },
          transitTime: { "@type": "QuantitativeValue", minValue: "1", maxValue: "3", unitCode: "DAY" },
        },
        shippingDestination: { "@type": "DefinedRegion", addressCountry: "TR" },
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
      bestRating: "5",
      worstRating: "1",
    },
    category: "Ev Dekorasyon > Kapi Aksesuarlari > Kapi Isimligi",
    material: "Ahsap Kompozit",
    additionalProperty: [
      { "@type": "PropertyValue", name: "Kisisellestirilebilir", value: "Evet" },
      { "@type": "PropertyValue", name: "Kargo", value: "Ucretsiz" },
      { "@type": "PropertyValue", name: "Kapida Odeme", value: "Evet" },
    ],
  };

  // BreadcrumbList Schema
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Urunler", item: `${SITE_URL}/#urunler` },
      { "@type": "ListItem", position: 3, name: product.name, item: `${SITE_URL}/urun/${product.slug}` },
    ],
  };

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <main className="product-detail-main">
        <ProductDetailClient product={product} relatedProducts={relatedProducts} />
      </main>
      <Footer />
      <StickyElements />
      <style>{`
        .product-detail-main { padding-top: 140px; }
        @media (max-width: 767px) { .product-detail-main { padding-top: 100px; } }
      `}</style>
    </>
  );
}
