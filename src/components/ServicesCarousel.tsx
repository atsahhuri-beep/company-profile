
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    id: "event-management",
    name: "Event & Event Management",
    image: "/images/service-1.png",
  },
  {
    id: "kol-influencer",
    name: "KOL & Influencer",
    image: "/images/service-2.png",
  },
  {
    id: "talent-model",
    name: "Talent & Model",
    image: "/images/service-3.png",
  },
  {
    id: "event-crew",
    name: "Event Crew",
    image: "/images/service-4.png",
  },
  {
    id: "creative-agency",
    name: "Creative Agency",
    image: "/images/service-5.png",
  },
  {
    id: "wedding-organizer",
    name: "Wedding Organizer",
    image: "/images/service-6.png",
  },
];

const repeatedServices = [
  ...services,
  ...services,
  ...services,
];

export default function ServicesCarousel() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragStartScrollLeft = useRef(0);
  const dragDistance = useRef(0);
  const preventClick = useRef(false);
  const suppressClickTimer = useRef<ReturnType<
    typeof setTimeout
  > | null>(null);

  const [imageErrors, setImageErrors] = useState<
    Record<string, boolean>
  >({});
  const [dragging, setDragging] = useState(false);

  const getSetWidth = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return 0;

    const first = slider.querySelector<HTMLElement>(
      '[data-card-index="0"]'
    );

    const seventh = slider.querySelector<HTMLElement>(
      '[data-card-index="6"]'
    );

    if (!first || !seventh) return 0;

    return seventh.offsetLeft - first.offsetLeft;
  }, []);

  const normalizeScroll = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const setWidth = getSetWidth();
    if (!setWidth) return;

    if (slider.scrollLeft < setWidth * 0.5) {
      slider.scrollLeft += setWidth;

      if (isDragging.current) {
        dragStartScrollLeft.current += setWidth;
      }
    } else if (
      slider.scrollLeft > setWidth * 1.5
    ) {
      slider.scrollLeft -= setWidth;

      if (isDragging.current) {
        dragStartScrollLeft.current -= setWidth;
      }
    }
  }, [getSetWidth]);

  // Posisi awal galeri berada di rangkaian tengah.
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const setWidth = getSetWidth();

    if (setWidth > 0) {
      slider.scrollLeft = setWidth;
    }

    const handleResize = () => {
      const newWidth = getSetWidth();
      if (newWidth > 0) {
        slider.scrollLeft = newWidth;
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [getSetWidth]);

  // Scroll horizontal hanya ketika kursor
  // berada tepat di area galeri foto.
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const handleWheel = (event: WheelEvent) => {
      // Tetap izinkan Ctrl + scroll untuk zoom.
      if (event.ctrlKey) return;

      // Hentikan scroll vertikal halaman.
      event.preventDefault();

      // Gunakan pergerakan roda mouse/touchpad.
      const movement =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY;

      // Konversi deltaMode bila bukan pixel.
      const multiplier =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
          ? window.innerHeight
          : 1;

      slider.scrollLeft += movement * multiplier;

      normalizeScroll();
    };

    slider.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    return () => {
      slider.removeEventListener("wheel", handleWheel);
    };
  }, [normalizeScroll]);

  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (event.pointerType === "touch") return;
    if (event.button !== 0) return;

    const slider = sliderRef.current;
    if (!slider) return;

    isDragging.current = true;
    dragStartX.current = event.clientX;
    dragStartScrollLeft.current = slider.scrollLeft;
    dragDistance.current = 0;
    preventClick.current = false;

    setDragging(true);
    slider.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (!isDragging.current) return;

    const slider = sliderRef.current;
    if (!slider) return;

    const difference =
      event.clientX - dragStartX.current;

    dragDistance.current = Math.abs(difference);

    slider.scrollLeft =
      dragStartScrollLeft.current - difference;

    normalizeScroll();
  };

  const handlePointerUp = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (!isDragging.current) return;

    isDragging.current = false;
    setDragging(false);

    if (dragDistance.current > 8) {
      preventClick.current = true;

      if (suppressClickTimer.current) {
        clearTimeout(suppressClickTimer.current);
      }

      suppressClickTimer.current = setTimeout(() => {
        preventClick.current = false;
      }, 150);
    }

    const slider = sliderRef.current;

    if (slider?.hasPointerCapture(event.pointerId)) {
      slider.releasePointerCapture(event.pointerId);
    }
  };

  useEffect(() => {
    return () => {
      if (suppressClickTimer.current) {
        clearTimeout(suppressClickTimer.current);
      }
    };
  }, []);

  return (
    <section
      id="services"
      className="flex min-h-[100svh] scroll-mt-20 flex-col justify-center overflow-hidden bg-[#f8f5ef] py-20 md:py-24"
    >
      {/* HEADER */}
      <div className="container-custom">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-5 text-forest">
              01 / WHAT WE DO
            </p>

            <h2 className="text-4xl font-semibold tracking-[-0.055em] text-forest md:text-6xl xl:text-7xl">
              Our Services
              <span className="text-[#b8b99f]">.</span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-[1.8] text-[#667064]">
            Solusi kreatif dan event yang dirancang
            untuk menghadirkan pengalaman berkesan
            bagi setiap brand dan perusahaan.
          </p>
        </div>
      </div>

      {/* INFINITE HORIZONTAL GALLERY */}
      <div
        ref={sliderRef}
        onScroll={normalizeScroll}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`flex w-full gap-5 overflow-x-auto overscroll-x-contain px-5 pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-7 md:px-[5vw] ${
          dragging
            ? "cursor-grabbing select-none"
            : "cursor-grab"
        }`}
        style={{
          touchAction: "pan-x pan-y",
          scrollBehavior: "auto",
        }}
      >
        {repeatedServices.map((service, index) => (
          <Link
            key={`${service.id}-${index}`}
            data-card-index={index}
            href={`/services#${service.id}`}
            draggable={false}
            onClick={(event) => {
              if (preventClick.current) {
                event.preventDefault();
                preventClick.current = false;
              }
            }}
            className="group relative block aspect-video w-[85vw] shrink-0 overflow-hidden bg-[#31563d] sm:w-[70vw] md:w-[58vw] lg:w-[52vw] xl:w-[48vw]"
          >
            {/* IMAGE */}
            {!imageErrors[service.id] ? (
              <Image
                src={service.image}
                alt={service.name}
                fill
                draggable={false}
                sizes="(max-width: 640px) 85vw, (max-width: 1024px) 65vw, 50vw"
                className="pointer-events-none object-cover transition-transform duration-700 group-hover:scale-105"
                onError={() => {
                  setImageErrors((previous) => ({
                    ...previous,
                    [service.id]: true,
                  }));
                }}
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-[#456b50] to-[#203e2d]" />
            )}

            {/* OVERLAY */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

            {/* ARROW ICON */}
            <div className="pointer-events-none absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/60 text-white transition-all duration-300 group-hover:bg-white group-hover:text-forest md:right-9 md:top-9">
              <ArrowUpRight size={21} />
            </div>

            {/* SERVICE NAME */}
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 p-7 md:p-10">
              <div className="mb-4 h-px w-12 bg-white/80" />

              <h3 className="max-w-lg text-2xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-3xl md:text-4xl xl:text-5xl">
                {service.name}
              </h3>
            </div>
          </Link>
        ))}
      </div>

      {/* FOOTER */}
      <div className="container-custom mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#8a927f]">
          Drag or scroll to explore
        </p>

        <Link
          href="/services"
          className="inline-flex w-fit items-center gap-3 border-b border-forest pb-2 text-[15px] font-semibold text-forest transition-all hover:gap-5"
        >
          Explore All Services
          <ArrowUpRight size={19} />
        </Link>
      </div>
    </section>
  );
}
