"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import Lightbox from "@/components/Lightbox";

interface ImageSliderProps {
  images: string[];
  alt?: string;
}

const AUTOPLAY_MS = 3000;

export default function ImageSlider({ images, alt = "" }: ImageSliderProps) {
  const count = images.length;
  const locale = useLocale();
  const t = useTranslations("a11y");
  const isRtl = locale === "ar";
  // `pos` ranges over 0..count — the extra slot is a clone of slide 0
  // used to create a seamless, always-forward loop.
  const [pos, setPos] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const slides = count > 1 ? [...images, images[0]] : images;

  const go = useCallback(
    (next: number) => {
      if (next < 0) {
        // Jump to the cloned last position instantly, then slide back to count-1.
        setAnimate(false);
        setPos(count);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setAnimate(true);
            setPos(count - 1);
          });
        });
        return;
      }
      setAnimate(true);
      setPos(next);
    },
    [count]
  );

  useEffect(() => {
    if (count <= 1 || paused || lightbox !== null) return;
    const id = setInterval(() => {
      setAnimate(true);
      setPos((p) => (p + 1) % (count + 1));
    }, AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [count, paused, lightbox]);

  const handleTransitionEnd = () => {
    if (pos === count) {
      // We've animated onto the clone of slide 0 — reset to the real
      // slide 0 instantly so the loop continues invisibly.
      setAnimate(false);
      setPos(0);
    }
  };

  if (count === 0) return null;

  // In RTL the track lays out right-to-left, so the offset must be positive.
  const offset = pos * 100 * (isRtl ? 1 : -1);

  return (
    <>
      <div
        className="group relative w-full aspect-video overflow-hidden bg-[#1e1e1e]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className="flex h-full"
          style={{
            transform: `translateX(${offset}%)`,
            transition: animate ? "transform 700ms cubic-bezier(0.65, 0, 0.35, 1)" : "none",
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {slides.map((src, i) => (
            <div key={`${src}-${i}`} className="relative h-full w-full flex-shrink-0">
              <Image
                src={src}
                alt={alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-contain"
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setLightbox(pos % count)}
          aria-label={t("openImage")}
          className="absolute end-2 top-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity hover:bg-black/80 group-hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#569cd6]"
        >
          <ZoomIn size={16} aria-hidden="true" />
        </button>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(pos - 1)}
              aria-label={t("previous")}
              className="absolute start-2 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity hover:bg-black/80 group-hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#569cd6]"
            >
              {isRtl ? <ChevronRight size={18} aria-hidden="true" /> : <ChevronLeft size={18} aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={() => go(pos + 1)}
              aria-label={t("next")}
              className="absolute end-2 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity hover:bg-black/80 group-hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#569cd6]"
            >
              {isRtl ? <ChevronLeft size={18} aria-hidden="true" /> : <ChevronRight size={18} aria-hidden="true" />}
            </button>

            <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={t("goToSlide", { n: i + 1 })}
                  aria-current={i === pos % count}
                  className="h-1.5 cursor-pointer rounded-full bg-white/60 transition-all focus:outline-none focus:ring-1 focus:ring-[#569cd6]"
                  style={{ width: i === pos % count ? 18 : 7, backgroundColor: i === pos % count ? "#ffffff" : undefined }}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {lightbox !== null && (
        <Lightbox
          images={images}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onIndexChange={setLightbox}
          alt={alt}
        />
      )}
    </>
  );
}
