
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { existsSync } from "node:fs";
import path from "node:path";

import Navbar from "@/components/Navbar";
import ServicesCarousel from "@/components/ServicesCarousel";
import PortfolioCarousel from "@/components/PortfolioCarousel";
import WhyChooseUs from "@/components/WhyChooseUs";
import { site } from "@/data/site";

function imageExists(imagePath: string) {
  return existsSync(
    path.join(
      process.cwd(),
      "public",
      imagePath.replace(/^\/+/, "")
    )
  );
}

export default function HomePage() {
  const hasHeroImage = imageExists("/images/hero.jpg");

  return (
    <main className="overflow-x-clip">
      <Navbar />

      {/* 01 - HERO */}
      <section
        id="home"
        className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#244330] text-white"
      >
        {hasHeroImage && (
          <Image
            src="/images/hero.jpg"
            alt="Creative event by Gudang Kreasi Mandiri"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/75" />

        <div className="container-custom relative z-10 pb-16 pt-36 md:pb-24">
          <p className="mb-7 text-xs font-semibold uppercase tracking-[0.25em] text-[#dfceb1]">
            END-TO-END CREATIVE & EVENT SOLUTIONS
          </p>

          <h1 className="max-w-5xl text-[clamp(54px,8vw,120px)] font-semibold leading-[0.97] tracking-[-0.07em]">
            Your Vision.
            <br />
            Our Creation.
          </h1>

          <div className="mt-10 flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl text-base leading-[1.8] text-white/85 md:text-lg">
              Creative ideas. Seamless execution.
              Meaningful experiences.
            </p>

            <Link
              href="/about"
              className="inline-flex w-fit items-center gap-3 border-b border-white/80 pb-3 text-[15px] font-semibold text-white transition-all hover:gap-5"
            >
              Discover Who We Are
              <ArrowUpRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* 02 - OUR SERVICES */}
      <ServicesCarousel />

      {/* 03 - OUR PORTFOLIO */}
      <PortfolioCarousel />

      {/* 04 - WHY CHOOSE US */}
      <WhyChooseUs />

      {/* FOOTER */}
      <footer className="bg-[#203e2d] py-12 text-white">
        <div className="container-custom">
          <div className="flex flex-col gap-10 border-b border-white/15 pb-10 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xl font-bold tracking-[-0.04em]">
                GUDANG KREASI MANDIRI
              </p>

              <p className="mt-3 text-sm text-white/60">
                {site.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-7">
              <Link
                href="/about"
                className="text-sm text-white/75 transition-colors hover:text-white"
              >
                About
              </Link>

              <Link
                href="/services"
                className="text-sm text-white/75 transition-colors hover:text-white"
              >
                Services
              </Link>

              <Link
                href="/portfolio"
                className="text-sm text-white/75 transition-colors hover:text-white"
              >
                Portfolio
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-white"
              >
                Let's Talk
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-7 text-xs text-white/45 md:flex-row md:items-center md:justify-between">
            <p>
              © {new Date().getFullYear()} {site.name}.
              All rights reserved.
            </p>

            <p>Your Vision. Our Creation.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
