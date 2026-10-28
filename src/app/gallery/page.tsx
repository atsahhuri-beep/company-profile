
"use client";

import { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

type GalleryItem = {
  id: number;
  type: "photo" | "video";
  title: string;
  src: string;
  poster?: string;
};

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    type: "photo",
    title: "Event Management",
    src: "/images/service-1.png",
  },
  {
    id: 2,
    type: "photo",
    title: "KOL & Influencer",
    src: "/images/service-2.png",
  },
  {
    id: 3,
    type: "photo",
    title: "Talent & Model",
    src: "/images/service-3.png",
  },
  {
    id: 4,
    type: "photo",
    title: "Event Crew",
    src: "/images/service-4.png",
  },
  {
    id: 5,
    type: "photo",
    title: "Creative Agency",
    src: "/images/service-5.png",
  },
  {
    id: 6,
    type: "photo",
    title: "Wedding Organizer",
    src: "/images/service-6.png",
  },

  // Tambahkan video nanti dengan format:
  // {
  //   id: 7,
  //   type: "video",
  //   title: "Event Highlight",
  //   src: "/videos/event-highlight.mp4",
  //   poster: "/images/event-thumbnail.jpg",
  // },
];

const filters = [
  { label: "All Media", value: "all" },
  { label: "Photos", value: "photo" },
  { label: "Videos", value: "video" },
] as const;

export default function GalleryPage() {
  const [filter, setFilter] = useState<
    "all" | "photo" | "video"
  >("all");

  const [activeIndex, setActiveIndex] = useState<number | null>(
    null
  );

  const filteredItems =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.type === filter);

  const activeItem =
    activeIndex !== null ? filteredItems[activeIndex] : null;

  const closeViewer = () => setActiveIndex(null);

  const changeMedia = (direction: number) => {
    if (activeIndex === null) return;

    setActiveIndex(
      (activeIndex + direction + filteredItems.length) %
        filteredItems.length
    );
  };

  return (
    <main className="min-h-screen bg-[#f8f5ef] text-[#203e2d]">
      <Navbar />

      {/* HEADER */}
      <section className="pb-12 pt-36 md:pb-14 md:pt-44">
        <div className="container-custom">
          <div className="flex flex-col gap-8 border-b border-[#31563d]/15 pb-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#31563d]">
                VISUAL ARCHIVE / OUR MOMENTS
              </p>

              <h1 className="text-[clamp(56px,8vw,120px)] font-semibold leading-[0.95] tracking-[-0.075em]">
                Our Gallery
                <span className="text-[#8a9a89]">.</span>
              </h1>
            </div>

            <p className="max-w-md text-sm leading-[1.9] text-[#667064] md:text-base">
              A collection of moments, experiences,
              and creative works captured through our journey.
            </p>
          </div>
        </div>
      </section>

      {/* FILTER AND GALLERY */}
      <section className="pb-20 md:pb-28">
        <div className="container-custom">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
            <div className="flex flex-wrap gap-2">
              {filters.map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => {
                    setFilter(item.value);
                    setActiveIndex(null);
                  }}
                  aria-pressed={filter === item.value}
                  className={`cursor-pointer border px-5 py-2.5 text-xs font-medium transition-colors ${
                    filter === item.value
                      ? "border-[#31563d] bg-[#31563d] text-white"
                      : "border-[#31563d]/20 text-[#31563d] hover:border-[#31563d]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <p className="text-xs text-[#819080]">
              {filteredItems.length} Media
            </p>
          </div>

          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="group cursor-pointer text-left"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#e6e6de]">
                    <Image
                      src={item.poster || item.src}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {item.type === "video" && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/80 bg-black/20 text-xl text-white backdrop-blur-sm">
                          ▶
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-4">
                    <h2 className="text-sm font-semibold md:text-base">
                      {item.title}
                    </h2>

                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#819080]">
                      {item.type}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="flex min-h-64 items-center justify-center border border-[#31563d]/15">
              <p className="text-sm text-[#667064]">
                No media available in this category yet.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* LIGHTBOX */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 px-4 py-20"
        >
          <button
            type="button"
            onClick={closeViewer}
            aria-label="Close gallery"
            className="absolute right-5 top-5 z-20 cursor-pointer text-white"
          >
            <X size={28} />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => changeMedia(-1)}
                aria-label="Previous media"
                className="absolute left-3 top-1/2 z-20 -translate-y-1/2 cursor-pointer text-white md:left-8"
              >
                <ChevronLeft size={30} />
              </button>

              <button
                type="button"
                onClick={() => changeMedia(1)}
                aria-label="Next media"
                className="absolute right-3 top-1/2 z-20 -translate-y-1/2 cursor-pointer text-white md:right-8"
              >
                <ChevronRight size={30} />
              </button>
            </>
          )}

          <div className="w-full max-w-5xl px-8 text-center md:px-14">
            {activeItem.type === "photo" ? (
              <div className="relative h-[65vh] w-full">
                <Image
                  src={activeItem.src}
                  alt={activeItem.title}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
            ) : (
              <video
                key={activeItem.src}
                src={activeItem.src}
                controls
                autoPlay
                playsInline
                poster={activeItem.poster}
                className="mx-auto max-h-[65vh] w-full"
              />
            )}

            <p className="mt-5 text-sm font-medium text-white">
              {activeItem.title}
            </p>

            <p className="mt-2 text-xs text-white/50">
              {activeIndex !== null ? activeIndex + 1 : 0} /{" "}
              {filteredItems.length}
            </p>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-[#203e2d] py-8 text-white">
        <div className="container-custom flex flex-col gap-3 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} CV. Gudang Kreasi Mandiri.
            All rights reserved.
          </p>

          <p>Your Vision. Our Creation.</p>
        </div>
      </footer>
    </main>
  );
}
