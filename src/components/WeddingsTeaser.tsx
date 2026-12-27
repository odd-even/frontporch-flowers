"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { OrderBouquetControls } from "@/components/BouquetInquiry";
import { PhotoLightbox } from "@/components/PhotoLightbox";
import { Reveal } from "@/components/Reveal";
import type { SitePhoto } from "@/lib/photos.shared";

interface WeddingsTeaserProps {
  photos: SitePhoto[];
  squareReady?: boolean;
}

export function WeddingsTeaser({ photos, squareReady = false }: WeddingsTeaserProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (!photos.length) return null;

  const feature = photos[0];
  const secondary = photos[1] || photos[0];

  return (
    <section id="weddings" className="scroll-mt-24 overflow-hidden bg-cream">
      <div className="max-w-6xl mx-auto px-6 pt-14 md:pt-20 pb-8 md:pb-10">
        <Reveal variant="up">
          <p className="text-sage-dark text-sm uppercase tracking-[0.2em] mb-3">
            Front Porch Flowers
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-charcoal">Weddings</h2>
          <p className="text-warm-brown/80 max-w-xl mt-3 text-balance">
            Garden-grown florals for your day — bridal bouquets, party flowers, and
            arrangements made from what&apos;s blooming.
          </p>
        </Reveal>
      </div>

      <Reveal variant="fade" className="relative">
        <div className="grid md:grid-cols-12 gap-2 md:gap-3 px-2 md:px-3">
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            className="group relative md:col-span-8 aspect-[5/4] md:aspect-[16/10] overflow-hidden cursor-zoom-in"
            aria-label={`View ${feature.alt}`}
          >
            <Image
              src={feature.src}
              alt={feature.alt}
              fill
              priority
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              sizes="(max-width: 768px) 100vw, 70vw"
            />
          </button>
          <button
            type="button"
            onClick={() => setActiveIndex(1)}
            className="group relative hidden md:block md:col-span-4 h-full min-h-[20rem] overflow-hidden cursor-zoom-in"
            aria-label={`View ${secondary.alt}`}
          >
            <Image
              src={secondary.src}
              alt={secondary.alt}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              sizes="30vw"
            />
          </button>
        </div>
      </Reveal>

      <div className="max-w-6xl mx-auto px-6 pt-8 md:pt-10 pb-6">
        <Reveal variant="up" className="flex flex-wrap items-center gap-3">
          <OrderBouquetControls squareReady={squareReady}>
            {(openOrder) => (
              <button
                type="button"
                onClick={openOrder}
                className="btn bg-terracotta text-cream hover:bg-terracotta-dark"
              >
                Inquire for next year
              </button>
            )}
          </OrderBouquetControls>
          <Link
            href="/gallery"
            className="btn border border-sage/30 text-charcoal hover:border-sage/50 hover:bg-sage/5"
          >
            See more in the gallery
          </Link>
        </Reveal>
      </div>

      {photos.length > 1 ? (
        <Reveal
          stagger
          variant="scale"
          staggerMs={70}
          className="flex gap-2 md:gap-3 overflow-x-auto overscroll-x-contain px-2 md:px-3 pb-14 md:pb-20 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {photos.slice(1, 10).map((photo, index) => {
            const photoIndex = index + 1;
            const hideOnDesktop = photoIndex === 1;
            return (
              <button
                key={photo.src}
                type="button"
                onClick={() => setActiveIndex(photoIndex)}
                className={`group relative shrink-0 snap-start overflow-hidden cursor-zoom-in w-[42vw] sm:w-[28vw] md:w-[18vw] aspect-[3/4] ${
                  hideOnDesktop ? "md:hidden" : ""
                }`}
                aria-label={`View ${photo.alt}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  sizes="(max-width: 640px) 42vw, (max-width: 768px) 28vw, 18vw"
                />
              </button>
            );
          })}
        </Reveal>
      ) : null}

      <PhotoLightbox
        photos={photos}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  );
}
