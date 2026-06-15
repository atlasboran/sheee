export interface SEOPage {
  slug: string;
  title: string;
  h1: string;
  metaDescription: string;
  heroText: string;
  keywords: string[];
  category: string;
  relatedSlugs: string[];
}

export const seoPages: SEOPage[] = [
  // Ana Anahtar Kelimeler
  {
    slug: "kisiye-ozel-kapi-isimligi",
    title: "Kişiye Özel Kapı İsimliği | Premium Ahşap Tasarım",
    h1: "Kişiye Özel Kapı İsimliği",
    metaDescription:
      "Kişiye özel ahşap kapı isimliği ile evinizin girişine şıklık katın. 3D kabartmalı altın yaldız yazı, aynı gün kargo. ✓ Kapıda ödeme",
    heroText:
      "Kapınıza özel tasarlanmış, premium ahşap isimlik ile evinize değer katın. Her isimlik benzersiz, her kapı özel.",
    keywords: [
      "kişiye özel kapı isimliği",
      "isimli kapı süsü",
      "özel tasarım kapı isimliği",
    ],
    category: "Kapı İsimliği",
    relatedSlugs: ["ahsap-kapi-susu", "apartman-kapi-susu"],
  },
  {
    slug: "ahsap-kapi-susu",
    title: "Ahşap Kapı Süsü | El Yapımı Dekoratif Tasarımlar",
    h1: "Ahşap Kapı Süsü",
    metaDescription:
      "Ahşap kapı süsü modelleri ile kapınızı güzelleştirin. Doğal ahşap görünüm, kişiye özel isim yazımı. ✓ Aynı gün kargo ✓ Kapıda ödeme",
    heroText:
      "Doğal ahşap estetiği ile kapınıza sıcak bir karşılama sunun. El işçiliği kalitesinde, fabrikasyon hızında.",
    keywords: ["ahşap kapı süsü", "kapı süsü ahşap", "dekoratif kapı süsü"],
    category: "Kapı Süsü",
    relatedSlugs: ["kisiye-ozel-kapi-isimligi", "dekoratif-kapi-tabelasi"],
  },
  {
    slug: "kapi-isimligi",
    title: "Kapı İsimliği Modelleri | 2025 En Şık Tasarımlar",
    h1: "Kapı İsimliği Modelleri",
    metaDescription:
      "En şık kapı isimliği modelleri burada! Ahşap, modern ve dekoratif kapı isimlik seçenekleri. ✓ Kişiye özel ✓ Aynı gün kargo",
    heroText:
      "2025'in en trend kapı isimliği modelleri ile tanışın. Şıklık ve kişiselliği bir arada yaşayın.",
    keywords: [
      "kapı isimliği",
      "kapı isimliği modelleri",
      "kapı isimlik",
    ],
    category: "Kapı İsimliği",
    relatedSlugs: [
      "kisiye-ozel-kapi-isimligi",
      "apartman-kapi-susu",
    ],
  },
  {
    slug: "kisiye-ozel-ahsap-isimlik",
    title: "Kişiye Özel Ahşap İsimlik | Kapı & Duvar İçin",
    h1: "Kişiye Özel Ahşap İsimlik",
    metaDescription:
      "Kişiye özel ahşap isimlik ile evinize dokunuş katın. Kapı ve duvar için uygun, 3D kabartmalı premium tasarım. ✓ Kapıda ödeme",
    heroText:
      "Ahşabın sıcaklığı, kişiselleştirmenin özelliği. Size özel hazırlanan ahşap isimlikler.",
    keywords: [
      "kişiye özel ahşap isimlik",
      "ahşap isimlik",
      "isimli ahşap tabela",
    ],
    category: "Ahşap İsimlik",
    relatedSlugs: ["ahsap-kapi-susu", "kisiye-ozel-kapi-isimligi"],
  },
  {
    slug: "apartman-kapi-susu",
    title: "Apartman Kapı Süsü | Şık & Dayanıklı Modeller",
    h1: "Apartman Kapı Süsü",
    metaDescription:
      "Apartman kapı süsü ile daire kapınızı özelleştirin. İsimli, numaralı ve dekoratif tasarımlar. ✓ Kişiye özel ✓ Hızlı kargo",
    heroText:
      "Apartman kapınıza şık ve kişisel bir dokunuş. Komşularınızın bile kıskançlıkla bakacağı tasarımlar.",
    keywords: [
      "apartman kapı süsü",
      "daire kapı süsü",
      "apartman kapı isimliği",
    ],
    category: "Kapı Süsü",
    relatedSlugs: ["villa-kapi-isimligi", "kapi-isimligi"],
  },
  {
    slug: "villa-kapi-isimligi",
    title: "Villa Kapı İsimliği | Premium Lüks Tasarımlar",
    h1: "Villa Kapı İsimliği",
    metaDescription:
      "Villa kapı isimliği ile girişinize lüks bir dokunuş katın. Premium ahşap, altın yaldız detaylı özel tasarım. ✓ Ücretsiz kargo",
    heroText:
      "Villanızın girişine yakışan, premium kalitede ahşap isimlik. Lüks ve zarafeti kapınıza taşıyın.",
    keywords: [
      "villa kapı isimliği",
      "villa kapı süsü",
      "lüks kapı isimliği",
    ],
    category: "Villa",
    relatedSlugs: ["apartman-kapi-susu", "kisiye-ozel-kapi-isimligi"],
  },
  {
    slug: "dekoratif-kapi-tabelasi",
    title: "Dekoratif Kapı Tabelası | Modern Tasarımlar",
    h1: "Dekoratif Kapı Tabelası",
    metaDescription:
      "Dekoratif kapı tabelası modelleri ile kapınızı süsleyin. Modern, ahşap ve kişiye özel seçenekler. ✓ Aynı gün kargo",
    heroText:
      "Kapınıza karakter katan dekoratif tabelalar. Modern çizgiler, doğal malzemeler.",
    keywords: [
      "dekoratif kapı tabelası",
      "kapı tabelası",
      "süslü kapı tabelası",
    ],
    category: "Tabela",
    relatedSlugs: ["ahsap-kapi-susu", "kapi-isimligi"],
  },
  {
    slug: "hediyelik-kapi-isimligi",
    title: "Hediyelik Kapı İsimliği | Kişiye Özel Hediye",
    h1: "Hediyelik Kapı İsimliği",
    metaDescription:
      "Hediyelik kapı isimliği ile sevdiklerinize özel bir hediye verin. Kişiye özel üretim, şık paketleme. ✓ Hediye paketi mevcut",
    heroText:
      "Hediye arayanlar için mükemmel seçim! Kişiye özel isimlik, özenli paketleme ile kapınızda.",
    keywords: [
      "hediyelik kapı isimliği",
      "hediye kapı süsü",
      "kişiye özel hediye",
    ],
    category: "Hediye",
    relatedSlugs: [
      "yilbasi-hediyesi-kapi-susu",
      "yeni-ev-hediyesi",
    ],
  },
  // Hediye Odaklı SEO Sayfaları
  {
    slug: "yeni-ev-hediyesi",
    title: "Yeni Eve Hediye Ne Alınır? | Kişiye Özel Kapı İsimliği",
    h1: "Yeni Eve Hediye: Kişiye Özel Kapı İsimliği",
    metaDescription:
      "Yeni eve taşınanlara en güzel hediye! Kişiye özel ahşap kapı isimliği ile fark yaratın. ✓ Hediye paketi ✓ Aynı gün kargo",
    heroText:
      "Yeni eve taşınan sevdiklerinize en anlamlı hediye: onların ismiyle hazırlanan özel kapı isimliği.",
    keywords: [
      "yeni ev hediyesi",
      "yeni eve hediye ne alınır",
      "ev hediyesi",
      "taşınma hediyesi",
    ],
    category: "Hediye",
    relatedSlugs: [
      "hediyelik-kapi-isimligi",
      "yilbasi-hediyesi-kapi-susu",
    ],
  },
  {
    slug: "yilbasi-hediyesi-kapi-susu",
    title: "Yılbaşı Hediyesi Kapı Süsü | 2025 En İyi Hediye Fikirleri",
    h1: "Yılbaşı Hediyesi: Kişiye Özel Kapı Süsü",
    metaDescription:
      "Yılbaşına özel hediye arayanlara! Kişiye özel ahşap kapı isimliği ile benzersiz bir yılbaşı hediyesi verin. ✓ Hediye paketi",
    heroText:
      "Bu yılbaşında fark yaratan bir hediye verin. Kişiye özel ahşap kapı isimliği, sevdiklerinizi mutlu edecek.",
    keywords: [
      "yılbaşı hediyesi",
      "yılbaşı hediye fikirleri",
      "yılbaşı kapı süsü",
      "hediye ne alınır yılbaşı",
    ],
    category: "Hediye",
    relatedSlugs: ["yeni-ev-hediyesi", "hediyelik-kapi-isimligi"],
  },
  {
    slug: "hediye-kapi-susu-ne-alinir",
    title: "Hediye Kapı Süsü Ne Alınır? | 2025 En Güzel Fikirler",
    h1: "Hediye Olarak Kapı Süsü Ne Alınır?",
    metaDescription:
      "Hediye olarak kapı süsü mü arıyorsunuz? Kişiye özel ahşap isimlik ile benzersiz bir hediye verin. En güzel hediye fikirleri burada!",
    heroText:
      "Hediye seçmek zor olmasın! Kişiye özel kapı isimliği, her eve yakışan ve her zaman kullanılan anlamlı bir hediye.",
    keywords: [
      "hediye kapı süsü",
      "ne alınır hediye",
      "kapı süsü hediye",
      "anlamlı hediye fikirleri",
    ],
    category: "Hediye",
    relatedSlugs: ["yeni-ev-hediyesi", "hediyelik-kapi-isimligi"],
  },
  {
    slug: "ev-dekorasyon-kapi-susu",
    title: "Ev Dekorasyon Kapı Süsü | Modern Dekoratif Ürünler",
    h1: "Ev Dekorasyon: Kapı Süsü Modelleri",
    metaDescription:
      "Ev dekorasyonu için en şık kapı süsü modelleri. Ahşap, modern ve kişiye özel tasarımlar ile evinizi güzelleştirin.",
    heroText:
      "Evinizin dekorasyonunu kapınızdan başlatın. Modern ve kişisel kapı süsleri ile fark yaratın.",
    keywords: [
      "ev dekorasyon kapı süsü",
      "dekoratif kapı ürünleri",
      "ev dekorasyon fikirleri",
    ],
    category: "Dekorasyon",
    relatedSlugs: ["ahsap-kapi-susu", "dekoratif-kapi-tabelasi"],
  },
  {
    slug: "dugun-hediyesi-kapi-isimligi",
    title: "Düğün Hediyesi Kapı İsimliği | Yeni Çiftlere Özel",
    h1: "Düğün Hediyesi: Kişiye Özel Kapı İsimliği",
    metaDescription:
      "Yeni evlenen çiftlere en anlamlı düğün hediyesi! Çiftin soyadıyla hazırlanan özel ahşap kapı isimliği. ✓ Hediye paketi",
    heroText:
      "Yeni evlenen çiftlere verilebilecek en anlamlı hediye: iki ismi bir arada taşıyan özel kapı isimliği.",
    keywords: [
      "düğün hediyesi",
      "evlilik hediyesi",
      "çiftlere hediye",
      "düğün hediye fikirleri",
    ],
    category: "Hediye",
    relatedSlugs: ["yeni-ev-hediyesi", "hediyelik-kapi-isimligi"],
  },
  {
    slug: "anneler-gunu-hediyesi",
    title: "Anneler Günü Hediyesi | Kişiye Özel Kapı İsimliği",
    h1: "Anneler Günü Hediyesi: Özel Kapı İsimliği",
    metaDescription:
      "Anneler gününde annenize özel bir hediye! İsmiyle hazırlanan ahşap kapı isimliği ile onu mutlu edin. ✓ Özel paketleme",
    heroText:
      "Bu Anneler Günü'nde annenize kalıcı ve anlamlı bir hediye verin. İsmiyle hazırlanan özel kapı isimliği.",
    keywords: [
      "anneler günü hediyesi",
      "anneye hediye",
      "anneler günü hediye fikirleri",
      "anneye özel hediye",
    ],
    category: "Hediye",
    relatedSlugs: ["hediyelik-kapi-isimligi", "babalar-gunu-hediyesi"],
  },
  {
    slug: "babalar-gunu-hediyesi",
    title: "Babalar Günü Hediyesi | Kişiye Özel Ahşap İsimlik",
    h1: "Babalar Günü Hediyesi: Kişiye Özel Ahşap İsimlik",
    metaDescription:
      "Babalar gününe özel! Babanızın ismiyle hazırlanan ahşap kapı isimliği ile ona özel hissettirin. ✓ Aynı gün kargo",
    heroText:
      "Babanıza bu özel günde kalıcı bir hediye verin. Adına özel hazırlanan premium ahşap kapı isimliği.",
    keywords: [
      "babalar günü hediyesi",
      "babaya hediye",
      "babalar günü hediye fikirleri",
      "babaya özel hediye",
    ],
    category: "Hediye",
    relatedSlugs: ["anneler-gunu-hediyesi", "hediyelik-kapi-isimligi"],
  },
];

export function getSEOPageBySlug(slug: string): SEOPage | undefined {
  return seoPages.find((page) => page.slug === slug);
}

export function getRelatedPages(currentSlug: string): SEOPage[] {
  const currentPage = getSEOPageBySlug(currentSlug);
  if (!currentPage) return [];
  return currentPage.relatedSlugs
    .map((slug) => getSEOPageBySlug(slug))
    .filter((page): page is SEOPage => page !== undefined);
}

export function getAllSEOSlugs(): string[] {
  return seoPages.map((page) => page.slug);
}
