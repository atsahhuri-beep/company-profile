
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type CircularGalleryProps = {
  title: string;
  folderNumber: number;
};

const PHOTO_COUNT = 5;

function GalleryPhoto({
  src,
  fallback,
  alt,
}: {
  src: string;
  fallback: string;
  alt: string;
}) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#31563d]">
      {!failed ? (
        <Image
          src={currentSrc}
          alt={alt}
          fill
          draggable={false}
          sizes="(max-width: 768px) 80vw, 42vw"
          className="pointer-events-none select-none object-cover"
          onError={() => {
            if (currentSrc !== fallback) {
              setCurrentSrc(fallback);
            } else {
              setFailed(true);
            }
          }}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#56745d] to-[#203e2d]" />
      )}
    </div>
  );
}

export default function CircularGallery({
  title,
  folderNumber,
}: CircularGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const galleryRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const dragMoved = useRef(false);
  const wheelAmount = useRef(0);
  const lastWheelTime = useRef(0);

  const move = (direction: number) => {
    setActiveIndex((previous) =>
      (previous + direction + PHOTO_COUNT) % PHOTO_COUNT
    );
  };

  useEffect(() => {
    const element = galleryRef.current;
    if (!element) return;

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;

      event.preventDefault();

      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY;

      const now = Date.now();

      if (now - lastWheelTime.current > 350) {
        wheelAmount.current = 0;
      }

      lastWheelTime.current = now;
      wheelAmount.current += delta;

      if (Math.abs(wheelAmount.current) >= 45) {
        const direction =
          wheelAmount.current > 0 ? 1 : -1;

        setActiveIndex((previous) =>
          (previous + direction + PHOTO_COUNT) % PHOTO_COUNT
        );

        wheelAmount.current = 0;
      }
    };

    element.addEventListener("wheel", handleWheel, {
      passive: false,
    });

    return () => {
      element.removeEventListener("wheel", handleWheel);
    };
  }, []);

  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (event.pointerType !== "mouse") return;
    if (event.button !== 0) return;

    dragStartX.current = event.clientX;
    dragMoved.current = false;

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (dragStartX.current === null) return;

    const difference = event.clientX - dragStartX.current;

    if (Math.abs(difference) > 35) {
      move(difference < 0 ? 1 : -1);
      dragMoved.current = true;
    }

    dragStartX.current = null;

    if (
      event.currentTarget.hasPointerCapture(event.pointerId)
    ) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    if (touchStartX.current === null) return;

    const endX = event.changedTouches[0]?.clientX ?? 0;
    const difference = endX - touchStartX.current;

    if (Math.abs(difference) > 35) {
      move(difference < 0 ? 1 : -1);
    }

    touchStartX.current = null;
  };

  return (
    <div className="w-full">
      <div
        ref={galleryRef}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          dragStartX.current = null;
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative h-[340px] w-full cursor-grab select-none overflow-hidden active:cursor-grabbing sm:h-[440px] lg:h-[570px]"
        style={{
          perspective: "1200px",
          touchAction: "pan-y",
        }}
        aria-label={`Galeri foto ${title}`}
      >
        <div className="pointer-events-none absolute inset-x-0 bottom-5 h-16 bg-[radial-gradient(ellipse_at_center,rgba(49,86,61,0.12),transparent_70%)]" />

        {Array.from({ length: PHOTO_COUNT }).map((_, index) => {
          let offset = index - activeIndex;

          if (offset > PHOTO_COUNT / 2) {
            offset -= PHOTO_COUNT;
          }

          if (offset < -PHOTO_COUNT / 2) {
            offset += PHOTO_COUNT;
          }

          const distance = Math.abs(offset);
          const isActive = offset === 0;

          const rotation = offset * -23;
          const depth = distance * -110;
          const scale = 1 - distance * 0.12;

          return (
            <div
              key={index}
              className="absolute left-1/2 top-1/2 aspect-[4/3] w-[72vw] max-w-[540px] overflow-hidden shadow-[0_18px_50px_rgba(0,0,0,0.16)] transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[55vw] lg:w-[38vw]"
              style={{
                zIndex: 10 - distance,
                opacity: distance === 2 ? 0.65 : 1,
                filter:
                  isActive
                    ? "brightness(1)"
                    : "brightness(0.75)",
                transform: `
                  translate(-50%, -50%)
                  translateX(${offset * 65}%)
                  translateZ(${depth}px)
                  rotateY(${rotation}deg)
                  scale(${scale})
                `,
                transformStyle: "preserve-3d",
                pointerEvents: "none",
              }}
            >
              <GalleryPhoto
                src={`/images/service-${folderNumber}-${index + 1}.png`}
                fallback={`/images/service-${folderNumber}.png`}
                alt={`${title} - dokumentasi ${index + 1}`}
              />
            </div>
          );
        })}
      </div>

      <div className="mt-2 flex flex-col items-center gap-4">
        <p className="text-center text-xs font-medium uppercase tracking-[0.2em] text-[#849084]">
          Drag / Scroll / Swipe to Explore
        </p>

        <div className="flex items-center gap-2">
          {Array.from({ length: PHOTO_COUNT }).map((_, index) => (
            <span
              key={index}
              className={`h-[3px] transition-all duration-500 ${
                activeIndex === index
                  ? "w-9 bg-[#31563d]"
                  : "w-3 bg-[#31563d]/20"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
