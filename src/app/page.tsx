import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProductsGrid from "@/components/ProductsGrid";
import CampaignBanner from "@/components/CampaignBanner";
import ReviewsSection from "@/components/ReviewsSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import StickyElements from "@/components/StickyElements";
import { products } from "@/lib/data/products";

// Schema.org structured data for homepage
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "SheLife",
  url: "https://shelife.site",
  description: "Kişiye özel premium ahşap kapı isimliği. Aynı gün kargo, kapıda ödeme.",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://shelife.site/search?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

// ItemList schema for Google Merchant
const productListLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: products.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Product",
      name: p.name,
      url: `https://shelife.site/urun/${p.slug}`,
      image: `https://shelife.site${p.image}`,
      description: p.description,
      sku: `SHL-${p.id.toString().padStart(3, "0")}`,
      brand: { "@type": "Brand", name: "SheLife" },
      offers: {
        "@type": "Offer",
        priceCurrency: "TRY",
        price: p.price,
        availability: "https://schema.org/InStock",
        seller: { "@type": "Organization", name: "SheLife" },
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: p.rating,
        reviewCount: p.reviewCount,
      },
    },
  })),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productListLd) }} />
      <Header />
      <main>
        <HeroSection />
        <ProductsGrid />
        <CampaignBanner />
        <ReviewsSection />
        <FAQSection />
      </main>
      <Footer />
      <StickyElements />
    </>
  );
}
