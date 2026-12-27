import Image from "next/image";
import { WeddingInquiryButton } from "@/components/WeddingInquiryButton";
import type { SitePhoto } from "@/lib/photos.shared";

export function WeddingHero({
  photo,
  squareReady = false,
}: {
  photo: SitePhoto;
  squareReady?: boolean;
}) {
  return (
    <section
      data-header-zone="hero"
      className="relative flex h-[100dvh] max-h-[100dvh] items-end overflow-hidden md:h-svh md:max-h-none"
    >
      <div className="absolute inset-0">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority
          quality={90}
          className="object-cover object-[center_42%] md:object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-charcoal/15" />
        <div className="absolute inset-0 bg-brand-gradient opacity-15 mix-blend-soft-light" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/92 via-charcoal/45 via-terracotta/8 to-dusty-rose/12" />
      </div>

      <div className="relative w-full px-6 md:px-8 lg:px-10 pb-12 md:pb-16 pt-24">
        <div className="max-w-2xl flex flex-col items-start">
          <p className="hero-copy-in mb-6 rounded-full bg-cream/15 backdrop-blur-sm border border-cream/20 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-cream/90">
            Now booking weddings
          </p>
          <h1 className="hero-copy-in hero-copy-in-delay-1 font-display text-5xl md:text-7xl text-cream leading-[1.1] mb-6">
            <span className="block">Garden-grown</span>
            <span className="font-accent text-6xl md:text-8xl text-sage-light block -ml-[0.24em]">
              weddings
            </span>
          </h1>
          <p className="hero-copy-in hero-copy-in-delay-2 font-body text-lg md:text-xl text-cream/85 leading-relaxed mb-8 max-w-xl md:max-w-2xl text-balance">
            Bridal bouquets, party flowers, and arrangements cut from what&apos;s
            blooming in my backyard.
          </p>
          <div className="hero-copy-in hero-copy-in-delay-4 flex flex-wrap items-center gap-3">
            <WeddingInquiryButton squareReady={squareReady} />
            <a
              href="#wedding-options"
              className="btn border border-cream/35 bg-transparent text-cream hover:border-cream/55"
            >
              Wedding options
            </a>
          </div>
          <p className="hero-copy-in hero-copy-in-delay-4 mt-6 text-xs text-cream/70">
            Photos by Lynn Murphy / Reflections Photo
          </p>
        </div>
      </div>
    </section>
  );
}
