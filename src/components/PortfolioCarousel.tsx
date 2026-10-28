
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MoveHorizontal } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Corporate Event Experience",
    category: "Event Management",
    image: "/images/service-1.png",
    slug: "corporate-event-experience",
  },
  {
    id: 2,
    title: "Brand Campaign",
    category: "KOL & Influencer",
    image: "/images/service-2.png",
    slug: "brand-campaign",
  },
  {
    id: 3,
    title: "Talent Production",
    category: "Talent & Model",
    image: "/images/service-3.png",
    slug: "talent-production",
  },
  {
    id: 4,
    title: "Event Production Team",
    category: "Event Crew",
    image: "/images/service-4.png",
    slug: "event-production-team",
  },
  {
    id: 5,
    title: "Creative Campaign",
    category: "Creative Agency",
    image: "/images/service-5.png",
    slug: "creative-campaign",
  },
  {
    id: 6,
    title: "Wedding Celebration",
    category: "Wedding Organizer",
    image: "/images/service-6.png",
    slug: "wedding-celebration",
  },
];

const repeatedProjects = [
  ...projects,
  ...projects,
  ...projects,
];

export default function PortfolioCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({
    active: false,
    startX: 0,
    startScroll: 0,
    moved: false,
    suppressClick: false,
  });

  const [ready, setReady] = useState(false);

  const getSetWidth = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 0;

    const first = track.children[0] as HTMLElement | undefined;
    const nextSet = track.children[
      projects.length
    ] as HTMLElement | undefined;

    if (!first || !nextSet) return 0;

    return nextSet.offsetLeft - first.offsetLeft;
  }, []);

  const normalizeScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const setWidth = getSetWidth();
    if (!setWidth) return;

    if (track.scrollLeft < setWidth * 0.5) {
      track.scrollLeft += setWidth;
    } else if (track.scrollLeft >= setWidth * 1.5) {
      track.scrollLeft -= setWidth;
    }
  }, [getSetWidth]);

  const getCardStep = () => {
    const track = trackRef.current;
    if (!track) return 0;

    const first = track.children[0] as HTMLElement | undefined;
    const second = track.children[1] as HTMLElement | undefined;

    if (!first || !second) return 0;

    return second.offsetLeft - first.offsetLeft;
  };

  const snapToCard = () => {
    const track = trackRef.current;
    if (!track) return;

    const step = getCardStep();
    if (!step) return;

    const target = Math.round(track.scrollLeft / step) * step;

    track.scrollTo({
      left: target,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const positionMiddle = () => {
      const setWidth = getSetWidth();

      if (setWidth > 0) {
        track.scrollLeft = setWidth;
        setReady(true);
      }
    };

    const frame = requestAnimationFrame(positionMiddle);

    const observer = new ResizeObserver(positionMiddle);
    observer.observe(track);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [getSetWidth]);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || event.button !== 0) {
      return;
    }

    const track = trackRef.current;
    if (!track) return;

    pointerRef.current.active = true;
    pointerRef.current.moved = false;
    pointerRef.current.suppressClick = false;
    pointerRef.current.startX = event.clientX;
    pointerRef.current.startScroll = track.scrollLeft;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    const pointer = pointerRef.current;

    if (!track || !pointer.active) return;

    const distance = event.clientX - pointer.startX;

    if (Math.abs(distance) > 6) {
      pointer.moved = true;
      pointer.suppressClick = true;

      if (!track.hasPointerCapture(event.pointerId)) {
        track.setPointerCapture(event.pointerId);
      }
    }

    if (!pointer.moved) return;

    track.scrollLeft = pointer.startScroll - distance;
    normalizeScroll();

    if (Math.abs(distance) > track.clientWidth) {
      pointer.startX = event.clientX;
      pointer.startScroll = track.scrollLeft;
    }
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    const pointer = pointerRef.current;

    if (!pointer.active) return;

    pointer.active = false;

    if (track?.hasPointerCapture(event.pointerId)) {
      track.releasePointerCapture(event.pointerId);
    }

    if (pointer.moved) {
      snapToCard();
    }
  };

  return (
    <section
      id="portfolio"
      className="flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#f8f5ef] py-20 text-[#203e2d] md:py-24"
    >
      {/* HEADER — tetap sejajar dengan konten website */}
      <div className="container-custom mb-10 w-full">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#31563d]">
              03 / SELECTED WORKS
            </p>

            <h2 className="text-[clamp(42px,5vw,72px)] font-semibold leading-[1.05] tracking-[-0.06em]">
              Our Portfolio
              <span className="text-[#8a9a89]">.</span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#667064] md:text-base">
              Explore the work behind every experience.
            </p>
          </div>

          <Link
            href="/portfolio"
            className="group inline-flex w-fit items-center gap-3 border-b border-[#31563d]/60 pb-2 text-sm font-semibold transition-colors hover:text-[#718875]"
          >
            View All Projects
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>

      {/* FULL-WIDTH CAROUSEL */}
      <div
        ref={trackRef}
        onScroll={normalizeScroll}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onClickCapture={(event) => {
          if (pointerRef.current.suppressClick) {
            event.preventDefault();
            event.stopPropagation();
            pointerRef.current.suppressClick = false;
          }
        }}
        className={`flex w-full cursor-grab gap-3 overflow-x-auto overscroll-x-contain select-none active:cursor-grabbing md:gap-4 lg:gap-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          ready ? "opacity-100" : "opacity-0"
        }`}
        style={{ touchAction: "pan-y" }}
      >
        {repeatedProjects.map((project, index) => (
          <Link
            key={`${project.id}-${index}`}
            href={`/portfolio/${project.slug}`}
            draggable={false}
            className="group block w-full shrink-0 sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-40px)/3)]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e6e6de]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                draggable={false}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="pointer-events-none object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
              />

              <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

              <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#f8f5ef] text-[#203e2d] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <ArrowUpRight size={18} />
              </div>
            </div>

            <div className="flex items-start justify-between gap-3 px-4 pt-4 md:px-5">
              <div>
                <h3 className="text-[17px] font-semibold tracking-[-0.035em] md:text-lg">
                  {project.title}
                </h3>

                <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.17em] text-[#819080]">
                  {project.category}
                </p>
              </div>

              <ArrowUpRight
                size={18}
                className="mt-1 shrink-0 text-[#31563d] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </div>
          </Link>
        ))}
      </div>

      {/* FOOTER */}
      <div className="container-custom mt-9 flex w-full items-center justify-between border-t border-[#31563d]/15 pt-5">
        <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#819080]">
          Drag or swipe to explore
        </p>

        <MoveHorizontal
          size={22}
          strokeWidth={1.4}
          className="text-[#31563d]"
        />
      </div>
    </section>
  );
}
