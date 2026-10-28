
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";

const missions = [
  {
    number: "01",
    title: "Integrated Solutions",
    description:
      "Menghadirkan layanan kreatif, event, dan pengelolaan sumber daya manusia profesional dalam satu solusi terpadu.",
  },
  {
    number: "02",
    title: "Innovation & Quality",
    description:
      "Menggabungkan ide inovatif dengan eksekusi yang presisi untuk menghasilkan karya dan pengalaman berkualitas.",
  },
  {
    number: "03",
    title: "Sustainable Collaboration",
    description:
      "Membangun kemitraan jangka panjang yang dilandasi kepercayaan, kolaborasi, dan pertumbuhan bersama.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f8f5ef] text-[#203e2d]">
      <Navbar />

      <section className="flex min-h-[100svh] items-center pb-10 pt-28 lg:pb-12 lg:pt-32">
        <div className="container-custom w-full">

          {/* TOP LABEL */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#31563d]/15 pb-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#31563d]">
              01 / ABOUT THE COMPANY
            </p>

            <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#819080]">
              CV. Gudang Kreasi Mandiri
            </p>
          </div>

          {/* MAIN CONTENT */}
          <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">

            {/* LEFT COLUMN */}
            <div>
              <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#819080]">
                WHO WE ARE
              </p>

              <h1 className="max-w-2xl text-[clamp(44px,5vw,78px)] font-semibold leading-[1.02] tracking-[-0.065em]">
                Creative Minds.
                <br />
                Meaningful
                <br />
                <span className="text-[#819080]">
                  Impact.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-[15px] leading-[1.85] text-[#667064]">
                CV. Gudang Kreasi Mandiri adalah
                perusahaan penyedia solusi kreatif dan
                event terintegrasi yang membantu brand,
                perusahaan, serta organisasi menciptakan
                pengalaman yang berkesan dan kampanye
                yang efektif.
              </p>

              <p className="mt-4 max-w-xl text-[15px] leading-[1.85] text-[#667064]">
                Melalui perpaduan kreativitas, strategi,
                dan eksekusi profesional, kami
                menghadirkan layanan mulai dari event
                management, KOL dan influencer, talent,
                event crew, creative agency, hingga
                wedding organizer.
              </p>

              {/* VISION */}
              <div className="mt-8 max-w-xl bg-[#31563d] p-6 text-white md:p-7">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#dfceb1]">
                  OUR VISION
                </p>

                <p className="text-[15px] leading-[1.85] text-white/90">
                  Menjadi partner strategis terdepan
                  dalam menghadirkan pengalaman acara,
                  manajemen talenta, dan produksi
                  kreatif yang inovatif, berdampak,
                  serta terintegrasi.
                </p>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div>
              {/* COMPANY IMAGE */}
              <div className="relative h-[230px] w-full overflow-hidden bg-[#31563d] sm:h-[270px] lg:h-[300px]">
                <Image
                  src="/images/hero.jpg"
                  alt="Dokumentasi event CV. Gudang Kreasi Mandiri"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
              </div>

              {/* MISSION */}
              <div className="mt-7">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#31563d]">
                    OUR MISSION
                  </p>

                  <span className="text-xs text-[#819080]">
                    03 Commitments
                  </span>
                </div>

                <div className="border-t border-[#31563d]/20">
                  {missions.map((mission) => (
                    <div
                      key={mission.number}
                      className="grid grid-cols-[34px_1fr] gap-4 border-b border-[#31563d]/15 py-4"
                    >
                      <span className="pt-1 text-xs font-semibold text-[#819080]">
                        {mission.number}
                      </span>

                      <div>
                        <h2 className="text-base font-semibold tracking-[-0.03em]">
                          {mission.title}
                        </h2>

                        <p className="mt-1.5 text-[13px] leading-[1.7] text-[#667064]">
                          {mission.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM */}
          <div className="mt-10 flex flex-col gap-5 border-t border-[#31563d]/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#819080]">
              End-to-End Creative & Event Solutions
            </p>

            <Link
              href="/services"
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#31563d] transition-all hover:gap-4"
            >
              Explore Our Services
              <ArrowUpRight size={18} />
            </Link>
          </div>

        </div>
      </section>
    </main>
  );
}
