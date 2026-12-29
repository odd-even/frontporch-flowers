"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent, type TouchEvent } from "react";
import { bannerImageClass } from "@/components/WeddingHero";
import type { SitePhoto } from "@/lib/photos.shared";

const ROTATE_MS = 5000;
const FADE_MS = 900;
const SWIPE_PX = 40;

export function WeddingsTeaser({ photos }: { photos: SitePhoto[] }) {
  const slides = photos.length > 0 ? photos : [];
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const swipedRef = useRef(false);

  useEffect(() => {
    if (slides.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [slides.length, index]);

  if (!slides.length) return null;

  function goToSlide(next: number) {
    setIndex(next);
  }

  function showNext() {
    if (slides.length < 2) return;
    setIndex((current) => (current + 1) % slides.length);
  }

  function showPrev() {
    if (slides.length < 2) return;
    setIndex((current) => (current - 1 + slides.length) % slides.length);
  }

  function onBannerClick(event: MouseEvent<HTMLElement>) {
    if (swipedRef.current) {
      swipedRef.current = false;
      return;
    }
    const target = event.target as HTMLElement;
    if (target.closest("a, button")) return;
    showNext();
  }

  function onTouchStart(event: TouchEvent<HTMLElement>) {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  }

  function onTouchEnd(event: TouchEvent<HTMLElement>) {
    const startX = touchStartX.current;
    touchStartX.current = null;
    if (startX == null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (endX == null) return;
    const delta = endX - startX;
    if (Math.abs(delta) < SWIPE_PX) return;
    swipedRef.current = true;
    if (delta < 0) showNext();
    else showPrev();
  }

  return (
    <section
      id="weddings"
      className={`relative flex h-[100dvh] max-h-[100dvh] scroll-mt-24 items-end overflow-hidden md:h-svh md:max-h-none ${
        slides.length > 1 ? "cursor-pointer" : ""
      }`}
      onClick={onBannerClick}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="absolute inset-0">
        {slides.map((photo, i) => (
          <div
            key={photo.src}
            className={`absolute inset-0 transition-opacity ease-in-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            style={{ transitionDuration: `${FADE_MS}ms` }}
            aria-hidden={i !== index}
          >
            <Image
              src={photo.src}
              alt={i === index ? photo.alt : ""}
              fill
              quality={95}
              className={bannerImageClass(photo.src)}
              sizes="100vw"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-charcoal/15" />
        <div className="absolute inset-0 bg-brand-gradient opacity-15 mix-blend-soft-light" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/92 via-charcoal/45 via-terracotta/8 to-dusty-rose/12" />
      </div>

      <div className="relative w-full px-6 md:px-8 lg:px-10 pb-28 md:pb-16 pt-24">
        <div className="max-w-2xl flex flex-col items-start">
          <p className="mb-6 rounded-full bg-charcoal/40 backdrop-blur-sm border border-cream/25 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-cream">
            Bridal packages
          </p>
          <h2 className="font-display text-5xl md:text-7xl text-cream leading-[1.1] mb-6">
            <span className="block">Garden-grown</span>
            <span className="font-accent text-6xl md:text-8xl text-sage-light block -ml-[0.24em]">
              weddings
            </span>
          </h2>
          <p className="font-body text-lg md:text-xl text-cream/85 leading-relaxed mb-8 max-w-xl md:max-w-2xl text-balance">
            I make bridal bouquets, party flowers, and DIY buckets from what&apos;s
            blooming in my backyard.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/weddings"
              className="btn bg-terracotta text-cream hover:bg-terracotta-dark"
            >
              See weddings
            </Link>
          </div>
          <p className="mt-6 text-xs text-cream/70">
            Photos by Lynn Murphy / Reflections Photo
          </p>
        </div>
      </div>

      {slides.length > 1 ? (
        <div className="absolute bottom-[5.75rem] right-6 z-10 flex gap-1.5 md:bottom-10 md:right-8 lg:right-10">
          {slides.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              aria-label={`Show bridal photo ${i + 1}`}
              aria-pressed={i === index}
              onClick={() => goToSlide(i)}
              className={`h-2.5 rounded-full transition-all ${
                i === index
                  ? "w-6 bg-cream"
                  : "w-2.5 bg-cream/55 hover:bg-cream/80"
              }`}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
