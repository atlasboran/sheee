import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "SheLife | Yapım Aşamasında",
  description: "SheLife yenileniyor. Çok yakında yayındayız.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fff8f2] text-[#241f21]">
      <section className="relative flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
        <div className="absolute left-[8%] top-[12%] h-24 w-24 rounded-full bg-[#ffd8dd] opacity-70 blur-2xl" />
        <div className="absolute right-[10%] top-[18%] h-28 w-28 rounded-full bg-[#ffe5a8] opacity-70 blur-2xl" />
        <div className="absolute bottom-[12%] left-[16%] h-32 w-32 rounded-full bg-[#d9f3ea] opacity-80 blur-2xl" />

        <div className="relative w-full max-w-3xl text-center">
          <div className="mx-auto mb-8 flex h-32 w-32 items-center justify-center rounded-full border border-[#f3ded0] bg-white shadow-[0_18px_60px_rgba(146,93,62,0.16)] sm:h-40 sm:w-40">
            <Image
              src="/logo.png"
              alt="SheLife"
              width={220}
              height={95}
              priority
              className="h-auto w-24 sm:w-32"
            />
          </div>

          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-[#c77a65]">
            Çok yakında
          </p>
          <h1 className="mx-auto max-w-2xl text-4xl font-black leading-tight text-[#241f21] sm:text-6xl">
            Tatlı bir şey hazırlanıyor.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[#6e5c56] sm:text-lg">
            SheLife ana sayfası şu anda yapım aşamasında. Yeni tasarımımız ve
            ürünlerimizle kısa süre içinde burada olacağız.
          </p>

          <div className="mt-10 flex items-center justify-center gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[#ef7d70]" />
            <span className="h-3 w-3 rounded-full bg-[#f7c660]" />
            <span className="h-3 w-3 rounded-full bg-[#7bcdb7]" />
          </div>

          <div className="mt-10 rounded-lg border border-[#f0dfd3] bg-white/65 px-5 py-4 text-sm font-medium text-[#7a6259] shadow-[0_14px_40px_rgba(146,93,62,0.10)] backdrop-blur">
            Bizi takipte kalın, çok yakında yayındayız.
          </div>
        </div>
      </section>
    </main>
  );
}
