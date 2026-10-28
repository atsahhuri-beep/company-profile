
import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import VerticalInfiniteGallery from "@/components/VerticalInfiniteGallery";
import { site } from "@/data/site";

// ========================================
// DATA LAYANAN PERUSAHAAN
// ========================================

const services = [
  {
    id: "event-management",
    number: "01",
    title: "Event & Event Management",
    tagline: "Creating Experiences That Matter.",
    description:
      "Kami menyediakan solusi penyelenggaraan acara secara menyeluruh, mulai dari pengembangan konsep, perencanaan teknis, koordinasi kebutuhan produksi, hingga pelaksanaan di lapangan. Layanan kami mencakup Event Organizer, Corporate Event, Exhibition & Expo, Brand Activation, Launching, serta Gathering. Setiap kegiatan dirancang dengan mempertimbangkan tujuan, karakter audiens, dan kebutuhan klien untuk menghadirkan pengalaman yang terencana, profesional, dan berkesan.",
    scope: [
      "Event Organizer",
      "Corporate Event",
      "Exhibition & Expo",
      "Brand Activation",
      "Launching",
      "Gathering",
    ],
  },
  {
    id: "kol-influencer",
    number: "02",
    title: "KOL & Influencer",
    tagline: "Connecting Brands With The Right Voices.",
    description:
      "Kami membantu brand membangun komunikasi yang relevan melalui kolaborasi dengan Key Opinion Leader (KOL) dan influencer. Layanan kami meliputi KOL Management, Influencer Campaign, KOL Selection, dan Content Collaboration. Setiap kerja sama dirancang dengan mempertimbangkan karakter brand, profil kreator, target audiens, serta tujuan kampanye sehingga pesan yang disampaikan lebih selaras dan memiliki nilai bagi audiens yang dituju.",
    scope: [
      "KOL Management",
      "Influencer Campaign",
      "KOL Selection",
      "Content Collaboration",
    ],
  },
  {
    id: "talent-model",
    number: "03",
    title: "Talent & Model",
    tagline: "The Right Talent For Every Occasion.",
    description:
      "Kami menyediakan layanan pengelolaan dan penyediaan talent untuk mendukung kebutuhan promosi, produksi konten, dan berbagai kegiatan event. Cakupan layanan kami meliputi Talent Management, Model, Brand Ambassador, MC / Host, Usher & Event Crew, Usher, serta SPG / SPB. Pemilihan talent disesuaikan dengan karakter acara, kebutuhan teknis, dan identitas brand agar setiap personel dapat menjalankan perannya secara tepat serta mendukung pengalaman yang positif bagi audiens.",
    scope: [
      "Talent Management",
      "Model",
      "Brand Ambassador",
      "MC / Host",
      "Usher & Event Crew",
      "Usher",
      "SPG / SPB",
    ],
  },
  {
    id: "event-crew",
    number: "04",
    title: "Event Crew",
    tagline: "Reliable Support Behind Every Event.",
    description:
      "Kami mendukung kelancaran operasional acara melalui penyediaan personel yang disesuaikan dengan kebutuhan kegiatan. Layanan Event Crew mencakup Registration Crew untuk membantu proses penerimaan peserta, Promotion Team untuk mendukung aktivitas promosi dan interaksi dengan pengunjung, serta dukungan Merchandise untuk penanganan dan distribusi perlengkapan promosi. Dengan koordinasi yang terarah, kami membantu menciptakan alur operasional acara yang lebih tertib dan efisien.",
    scope: [
      "Registration Crew",
      "Promotion Team",
      "Merchandise",
    ],
  },
  {
    id: "creative-agency",
    number: "05",
    title: "Creative Agency",
    tagline: "Ideas Crafted Into Meaningful Content.",
    description:
      "Kami membantu brand mengembangkan ide dan materi komunikasi kreatif yang sesuai dengan identitas serta tujuan bisnis. Melalui layanan Creative & Production, Creative Concept, Content Production, Photo & Video, dan Social Media Content, kami mendukung proses kreatif mulai dari pengembangan konsep hingga produksi konten. Setiap karya dirancang untuk menyampaikan pesan secara menarik, konsisten, dan relevan dengan kebutuhan audiens maupun platform komunikasi yang digunakan.",
    scope: [
      "Creative & Production",
      "Creative Concept",
      "Content Production",
      "Photo & Video",
      "Social Media Content",
    ],
  },
  {
    id: "wedding-organizer",
    number: "06",
    title: "Wedding Organizer",
    tagline: "Thoughtfully Planned, Beautifully Celebrated.",
    description:
      "Kami membantu pasangan mempersiapkan dan mengelola momen pernikahan melalui layanan Wedding Planner dan Wedding Organizer. Mulai dari perencanaan konsep, penyusunan kebutuhan acara, koordinasi dengan pihak terkait, hingga pendampingan pelaksanaan pada hari pernikahan, setiap tahapan diarahkan agar berjalan lebih terstruktur. Kami berupaya menghadirkan pengalaman yang nyaman dan berkesan, sehingga pasangan dapat menikmati momen istimewa bersama keluarga dan orang-orang terdekat.",
    scope: [
      "Wedding Planner",
      "Wedding Organizer",
    ],
  },
];

// ========================================
// WHATSAPP LINK
// ========================================

function getWhatsAppLink(serviceName: string) {
  const message =
    `Halo Gudang Kreasi Mandiri, saya ingin berkonsultasi ` +
    `mengenai layanan ${serviceName}. Mohon informasi lebih lanjut.`;

  return `https://wa.me/6282363557155?text=${encodeURIComponent(
    message
  )}`;
}

// ========================================
// SERVICES PAGE
// ========================================

export default function ServicesPage() {
  return (
    <main className="overflow-x-clip bg-[#f8f5ef] pt-20">
      <Navbar />

      {/* ========================================
          01 - HERO / PAGE INTRODUCTION
      ======================================== */}

      <section className="relative flex min-h-[calc(100svh-80px)] items-center overflow-hidden bg-[#203e2d] text-white">
        {/* BACKGROUND IMAGE */}
        <Image
          src="/images/services-hero.jpg"
          alt="Dokumentasi event Gudang Kreasi Mandiri"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* IMAGE OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/25" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />

        {/* HERO CONTENT */}
        <div className="container-custom relative z-10 flex w-full flex-col justify-center py-16 md:py-20">
          <div className="max-w-5xl">
            <p className="eyebrow mb-7 text-[#dfceb1]">
              OUR EXPERTISE
            </p>

            <h1 className="text-[clamp(58px,8vw,120px)] font-semibold leading-[0.95] tracking-[-0.07em]">
              What We
              <br />
              Do<span className="text-[#dfceb1]">.</span>
            </h1>
          </div>

          <div className="mt-10 flex flex-col gap-8 md:mt-12 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl text-base leading-[1.85] text-white/85 md:text-lg">
              Dari perencanaan event hingga produksi
              kreatif, kami menghadirkan beragam layanan
              yang dirancang untuk membantu mewujudkan
              kebutuhan dan visi setiap klien.
            </p>

            <a
              href="#event-management"
              className="inline-flex w-fit shrink-0 items-center gap-3 border-b border-white/75 pb-3 text-sm font-semibold text-white transition-all hover:gap-5"
            >
              Explore Our Services
              <ArrowDown size={19} />
            </a>
          </div>
        </div>

        {/* BOTTOM LABEL */}
        <div className="pointer-events-none absolute bottom-7 left-0 right-0 z-10 hidden md:block">
          <div className="container-custom">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">
              Creative Ideas. Meaningful Experiences.
            </p>
          </div>
        </div>
      </section>

      {/* ========================================
          02 - SERVICE DETAIL SECTIONS
      ======================================== */}

      {services.map((service, index) => {
        const isDark = index % 2 === 1;

        return (
          <section
            key={service.id}
            id={service.id}
            className={`flex min-h-[calc(100svh-80px)] scroll-mt-20 items-center overflow-hidden py-12 lg:py-10 ${
              isDark
                ? "bg-[#31563d] text-white"
                : "bg-[#f8f5ef] text-[#31563d]"
            }`}
          >
            <div className="container-custom w-full">
              {/* BALANCED SPLIT LAYOUT */}
              <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-12">
                {/* LEFT - SERVICE CONTENT */}
                <div className="max-w-3xl">
                  {/* SECTION NUMBER */}
                  <p
                    className={`eyebrow mb-7 ${
                      isDark
                        ? "text-[#dfceb1]"
                        : "text-[#819080]"
                    }`}
                  >
                    {service.number} / OUR SERVICES
                  </p>

                  {/* SERVICE TITLE */}
                  <h2 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.06em] md:text-5xl xl:text-6xl">
                    {service.title}
                    <span
                      className={
                        isDark
                          ? "text-[#dfceb1]"
                          : "text-[#a9b19f]"
                      }
                    >
                      .
                    </span>
                  </h2>

                  {/* TAGLINE */}
                  <p
                    className={`mt-5 text-xs font-semibold uppercase tracking-[0.18em] ${
                      isDark
                        ? "text-[#dfceb1]"
                        : "text-[#819080]"
                    }`}
                  >
                    {service.tagline}
                  </p>

                  {/* DESCRIPTION */}
                  <p
                    className={`mt-9 max-w-2xl text-base leading-[1.95] md:text-lg ${
                      isDark
                        ? "text-white/80"
                        : "text-[#667064]"
                    }`}
                  >
                    {service.description}
                  </p>

                  {/* SCOPE OF SERVICES */}
                  <div className="mt-9 flex flex-wrap gap-2.5">
                    {service.scope.map((item) => (
                      <span
                        key={item}
                        className={`border px-3.5 py-2 text-xs font-medium tracking-[0.01em] ${
                          isDark
                            ? "border-white/25 text-white/80"
                            : "border-[#31563d]/20 text-[#31563d]"
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* WHATSAPP CONSULTATION */}
                  <a
                    href={getWhatsAppLink(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-10 inline-flex w-fit items-center gap-3 border-b pb-3 text-sm font-semibold transition-all hover:gap-5 ${
                      isDark
                        ? "border-white/70 text-white"
                        : "border-[#31563d]/70 text-[#31563d]"
                    }`}
                  >
                    <MessageCircle size={19} />
                    Discuss This Service
                    <ArrowUpRight size={19} />
                  </a>
                </div>

                {/* RIGHT - LARGER VERTICAL GALLERY */}
                <div className="relative flex w-full items-center justify-center">
                  <VerticalInfiniteGallery
                    title={service.title}
                    serviceNumber={index + 1}
                    reverse={index % 2 === 1}
                  />
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* ========================================
          04 - FOOTER
      ======================================== */}

      <footer className="bg-[#203e2d] py-12 text-white">
        <div className="container-custom">
          <div className="flex flex-col gap-8 border-b border-white/15 pb-10 md:flex-row md:items-end md:justify-between">
            <div>
              <Link
                href="/"
                className="text-xl font-bold tracking-[-0.04em]"
              >
                GUDANG KREASI MANDIRI
              </Link>

              <p className="mt-3 text-sm text-white/60">
                {site.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-6 text-sm text-white/70">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/#portfolio">Portfolio</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>

          <p className="pt-7 text-xs text-white/45">
            © {new Date().getFullYear()} {site.name}.
            All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
