import type { Metadata } from "next";
import "./globals.css";
import { OrderProvider } from "@/components/OrderContext";
import { ThemeProvider } from "@/components/ThemeContext";
import { AuthProvider } from "@/components/AuthContext";
import { CartProvider } from "@/components/CartContext";
import OrderModal from "@/components/OrderModal";
import OrderModalWrapper from "@/components/OrderModalWrapper";

const SITE_URL = "https://shelife.site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SheLife | Kişiye Özel Ahşap Kapı İsimliği - Premium El Yapımı",
    template: "%s | SheLife",
  },
  description:
    "SheLife ile evinizin girişine şıklık katın. Kişiye özel 3D kabartmalı ahşap kapı isimliği, altın yaldız yazı, dekoratif bitki detayı. Aynı gün kargo, kapıda ödeme. ✓ 847+ mutlu müşteri ✓ 4.9/5 puan",
  keywords: [
    "kişiye özel kapı isimliği",
    "ahşap kapı süsü",
    "kapı isimliği",
    "kişiye özel ahşap isimlik",
    "apartman kapı süsü",
    "villa kapı isimliği",
    "dekoratif kapı tabelası",
    "hediyelik kapı isimliği",
    "yeni ev hediyesi",
    "kapı isimliği fiyat",
    "ahşap isimlik siparişi",
    "SheLife",
  ],
  openGraph: {
    title: "SheLife | Kişiye Özel Premium Ahşap Kapı İsimliği",
    description:
      "Evinizin girişine şıklık ve kişiye özel dokunuş katın. 3D kabartmalı altın yaldız yazı, aynı gün kargo, kapıda ödeme. 199 TL'den başlayan fiyatlarla.",
    type: "website",
    locale: "tr_TR",
    siteName: "SheLife",
    url: SITE_URL,
    images: [
      {
        url: `${SITE_URL}/images/og-image.png`,
        width: 1200,
        height: 630,
        alt: "SheLife - Kişiye Özel Ahşap Kapı İsimliği",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SheLife | Kişiye Özel Premium Ahşap Kapı İsimliği",
    description:
      "Premium ahşap kapı isimliği. Kişiye özel üretim, aynı gün kargo, kapıda ödeme. 199 TL'den başlayan fiyatlar.",
    images: [`${SITE_URL}/images/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "r5uRL5ce2rlyqdWJ2od_7PaznASnp5CnY0dep3iFPew",
  },
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        <meta name="theme-color" content="#1a1a2e" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@400;500;600;700&family=Cinzel:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <AuthProvider>
            <CartProvider>
              <OrderProvider>
                {children}
                <OrderModalWrapper />
              </OrderProvider>
            </CartProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
