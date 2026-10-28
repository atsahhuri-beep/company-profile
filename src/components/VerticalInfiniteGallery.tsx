
"use client";

import Image from "next/image";
import { useState } from "react";

type VerticalInfiniteGalleryProps = {
  title: string;
  serviceNumber: number;
  reverse?: boolean;
};

const PHOTO_COUNT = 5;

function GalleryImage({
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
    <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden bg-[#56745d]">
      {!failed ? (
        <Image
          src={currentSrc}
          alt={alt}
          fill
          sizes="(max-width: 768px) 85vw, 45vw"
          className="object-cover"
          onError={() => {
            if (currentSrc !== fallback) {
              setCurrentSrc(fallback);
            } else {
              setFailed(true);
            }
          }}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#64836a] to-[#203e2d]" />
      )}
    </div>
  );
}

export default function VerticalInfiniteGallery({
  title,
  serviceNumber,
  reverse = false,
}: VerticalInfiniteGalleryProps) {
  const photos = Array.from(
    { length: PHOTO_COUNT },
    (_, index) => ({
      id: index + 1,
      src: `/images/service-${serviceNumber}-${index + 1}.png`,
      fallback: `/images/service-${serviceNumber}.png`,
    })
  );

  return (
    <div className="relative h-[500px] w-full max-w-[440px] overflow-hidden sm:h-[620px] lg:h-[calc(100svh-150px)] lg:min-h-[600px] lg:max-h-[850px] lg:max-w-[560px]">
      <div
        className={`vertical-gallery-track ${
          reverse ? "vertical-gallery-reverse" : ""
        } flex flex-col gap-4`}
      >
        {[...photos, ...photos].map((photo, index) => (
          <div
            key={`${photo.id}-${index}`}
            className="relative w-full shrink-0 overflow-hidden"
            aria-hidden={index >= photos.length}
          >
            <GalleryImage
              src={photo.src}
              fallback={photo.fallback}
              alt={`${title} - dokumentasi ${photo.id}`}
            />
          </div>
        ))}
      </div>

      <style jsx>{`
        .vertical-gallery-track {
          animation: vertical-scroll 38s linear infinite;
          will-change: transform;
        }

        .vertical-gallery-reverse {
          animation-direction: reverse;
        }

        .vertical-gallery-track:hover {
          animation-play-state: paused;
        }

        @keyframes vertical-scroll {
          from {
            transform: translateY(0);
          }

          to {
            transform: translateY(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .vertical-gallery-track {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
