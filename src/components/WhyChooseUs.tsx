
"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Minus, Plus } from "lucide-react";

const advantages = [
  {
    number: "01",
    title: "One-Stop Solution",
    description:
      "Kami memahami bahwa setiap proyek membutuhkan koordinasi yang matang antara ide, sumber daya, dan pelaksanaan. Melalui layanan yang terintegrasi, Gudang Kreasi Mandiri membantu klien memenuhi berbagai kebutuhan event, KOL & influencer, talent, event crew, hingga produksi kreatif dalam satu kolaborasi. Pendekatan ini dirancang untuk mempermudah komunikasi, menjaga konsistensi konsep, dan membuat proses kerja lebih efisien dari tahap perencanaan hingga pelaksanaan.",
    image: "/images/why-1.png",
    highlight: "Integrated Creative Solutions",
  },
  {
    number: "02",
    title: "Eksekusi Presisi",
    description:
      "Ide kreatif yang kuat perlu didukung oleh pelaksanaan yang terencana. Karena itu, kami mengutamakan persiapan yang terstruktur, pembagian tanggung jawab yang jelas, serta koordinasi yang konsisten pada setiap tahapan proyek. Kami berupaya memastikan setiap detail diperhatikan dengan baik agar kegiatan berjalan sesuai tujuan, kebutuhan, dan ekspektasi klien.",
    image: "/images/why-2.png",
    highlight: "Thoughtful Planning & Execution",
  },
  {
    number: "03",
    title: "Jaringan Luas",
    description:
      "Setiap brand dan acara memiliki karakter serta kebutuhan yang berbeda. Kami menghubungkan kebutuhan tersebut dengan pilihan talent, model, KOL, influencer, dan event crew yang relevan dengan konsep kegiatan. Melalui pendekatan kolaboratif, kami membantu klien menemukan sumber daya yang tepat untuk membangun pengalaman dan komunikasi yang lebih efektif kepada audiens yang dituju.",
    image: "/images/why-3.png",
    highlight: "The Right People, The Right Impact",
  },
  {
    number: "04",
    title: "Solusi Fleksibel",
    description:
      "Kami percaya bahwa solusi terbaik tidak selalu berasal dari pendekatan yang sama untuk setiap proyek. Tim kami menyesuaikan konsep, ruang lingkup layanan, serta strategi pelaksanaan berdasarkan tujuan, prioritas, dan anggaran klien. Dengan komunikasi yang terbuka dan pendekatan yang adaptif, kami berupaya menghadirkan solusi yang relevan, realistis, dan tetap mengutamakan kualitas hasil.",
    image: "/images/why-4.png",
    highlight: "Tailored to Your Vision",
  },
];

export default function WhyChooseUs() {
  const [activeIndex, setActiveIndex] = useState(0);

  const [imageErrors, setImageErrors] = useState<
    Record<number, boolean>
  >({});

  const activeAdvantage = advantages[activeIndex];

  return (
    <section
      id="why-us"
      className="flex min-h-[100svh] scroll-mt-20 flex-col justify-center bg-[#31563d] py-20 text-white md:py-24"
    >
      <div className="container-custom">
        {/* SECTION HEADER */}
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-5 text-[#dfceb1]">
              04 / OUR ADVANTAGES
            </p>

            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.055em] md:text-6xl xl:text-7xl">
              Why Choose Us
              <span className="text-[#dfceb1]">.</span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-[1.8] text-white/70">
            Lebih dari sekadar penyedia layanan, kami ingin
            menjadi partner kreatif yang memahami visi,
            kebutuhan, dan tujuan setiap klien.
          </p>
        </div>

        {/* ACCORDION + IMAGE */}
        <div className="grid items-stretch gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 xl:gap-20">
          {/* ACCORDION */}
          <div className="border-t border-white/25">
            {advantages.map((advantage, index) => {
              const isActive = activeIndex === index;

              return (
                <div
                  key={advantage.number}
                  className="border-b border-white/25"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-expanded={isActive}
                    aria-controls={`advantage-panel-${index}`}
                    className="group flex w-full items-center gap-5 py-7 text-left md:gap-7 md:py-8"
                  >
                    <span
                      className={`shrink-0 text-sm font-semibold transition-colors duration-300 ${
                        isActive
                          ? "text-[#dfceb1]"
                          : "text-white/45"
                      }`}
                    >
                      {advantage.number}
                    </span>

                    <h3
                      className={`flex-1 text-xl font-semibold tracking-[-0.035em] transition-colors duration-300 sm:text-2xl xl:text-3xl ${
                        isActive
                          ? "text-white"
                          : "text-white/65 group-hover:text-white"
                      }`}
                    >
                      {advantage.title}
                    </h3>

                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? "border-[#dfceb1] bg-[#dfceb1] text-forest"
                          : "border-white/35 text-white group-hover:border-white"
                      }`}
                    >
                      {isActive ? (
                        <Minus size={18} strokeWidth={1.7} />
                      ) : (
                        <Plus size={18} strokeWidth={1.7} />
                      )}
                    </span>
                  </button>

                  <div
                    id={`advantage-panel-${index}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out ${
                      isActive
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="pb-8 pl-9 pr-4 md:pl-12 md:pr-10">
                        <p className="max-w-xl text-[15px] leading-[1.9] text-white/75">
                          {advantage.description}
                        </p>

                        <div className="mt-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.13em] text-[#dfceb1]">
                          <span className="h-px w-7 bg-[#dfceb1]" />
                          {advantage.highlight}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* DYNAMIC IMAGE */}
          <div className="relative min-h-[360px] overflow-hidden bg-[#244330] sm:min-h-[440px] lg:min-h-[560px]">
            {advantages.map((advantage, index) => {
              const isActive = activeIndex === index;

              return (
                <div
                  key={advantage.number}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    isActive
                      ? "z-10 opacity-100"
                      : "pointer-events-none z-0 opacity-0"
                  }`}
                  aria-hidden={!isActive}
                >
                  {!imageErrors[index] ? (
                    <Image
                      src={advantage.image}
                      alt={advantage.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover"
                      onError={() => {
                        setImageErrors((previous) => ({
                          ...previous,
                          [index]: true,
                        }));
                      }}
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-[#66806a] via-[#345940] to-[#183325]" />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-7 md:p-10">
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#dfceb1]">
                      {advantage.number} / OUR ADVANTAGES
                    </p>

                    <div className="flex items-end justify-between gap-4">
                      <h3 className="max-w-sm text-2xl font-semibold leading-tight tracking-[-0.04em] text-white md:text-3xl">
                        {advantage.highlight}
                      </h3>

                      <ArrowUpRight
                        size={26}
                        strokeWidth={1.5}
                        className="shrink-0 text-white"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM STATEMENT */}
        <div className="mt-14 flex flex-col gap-5 border-t border-white/20 pt-8 md:mt-20 md:flex-row md:items-center md:justify-between">
          <p className="max-w-3xl text-lg font-medium leading-[1.6] tracking-[-0.025em] text-white/85 md:text-xl">
            Setiap ide memiliki potensi untuk menjadi sesuatu
            yang luar biasa. Kami hadir untuk membantu
            mewujudkannya melalui kreativitas, kolaborasi,
            dan pelaksanaan yang terarah.
          </p>

          <span className="shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-[#dfceb1]">
            Your Vision. Our Creation.
          </span>
        </div>
      </div>
    </section>
  );
}
