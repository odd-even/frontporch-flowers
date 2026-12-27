import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/ArrowIcon";
import { Reveal } from "@/components/Reveal";
import type { SitePhoto } from "@/lib/photos.shared";

export function WeddingsTeaser({ photos }: { photos: SitePhoto[] }) {
  if (!photos.length) return null;

  const feature = photos[0];
  const secondary = photos[1] || photos[0];

  return (
    <section id="weddings" className="scroll-mt-24 bg-cream">
      <div className="max-w-6xl mx-auto px-6 pt-14 md:pt-20 pb-8 md:pb-10">
        <Reveal variant="up">
          <p className="text-sage-dark text-sm uppercase tracking-[0.2em] mb-3">
            For your day
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-charcoal">Weddings</h2>
          <p className="text-warm-brown/80 max-w-xl mt-3 text-balance">
            Garden-grown florals for smaller weddings — bridal bouquets, party flowers,
            and arrangements made from what&apos;s blooming.
          </p>
        </Reveal>
      </div>

      <Reveal variant="fade">
        <div className="grid md:grid-cols-12 gap-2 md:gap-3 px-2 md:px-3">
          <Link
            href="/weddings"
            className="group relative md:col-span-8 aspect-[5/4] md:aspect-[16/10] overflow-hidden"
          >
            <Image
              src={feature.src}
              alt={feature.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, 66vw"
            />
          </Link>
          <Link
            href="/weddings"
            className="group relative md:col-span-4 aspect-[5/4] md:aspect-auto md:min-h-full overflow-hidden"
          >
            <Image
              src={secondary.src}
              alt={secondary.alt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, 34vw"
            />
          </Link>
        </div>
      </Reveal>

      <div className="max-w-6xl mx-auto px-6 py-8 md:py-10">
        <Reveal variant="up">
          <Link
            href="/weddings"
            className="inline-flex items-center gap-2 text-sage-dark font-medium hover:text-sage transition-colors"
          >
            See wedding flowers
            <ArrowIcon />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
